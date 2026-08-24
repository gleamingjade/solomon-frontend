# Auth Redirects & `fetch()`

Why form login navigates manually while OAuth2 login relies on the backend's `sendRedirect`.

## The Core Rule

`fetch()`'s default `redirect` option is `'follow'`: if the response is a 3xx with a `Location` header, the browser follows it **inside the fetch call itself**, in the background. The final response comes back to your `.then()`/`await`, but the address bar, `history`, and React Router state never change — the page the user sees never moves.

A real browser navigation (`<a href>`, native `<form>` submit, `window.location = ...`) is different: the browser itself is the client following the redirect, so a 3xx during that navigation actually changes what's on screen.

## Why the Two Login Flows Differ

- **Form login** (`LoginScreen.tsx`) — the request is a `fetch()` POST to `/api/member/login`. Any `sendRedirect` the backend sends would be silently swallowed by `fetch`. So the backend (`FormLoginSuccessHandler`) just returns `200 OK`, and the frontend calls `navigate('/')` itself after checking `response.ok`.

- **OAuth2 login** (`OAuthButtons.tsx`) — the flow starts from a plain `<a href="/oauth2/authorization/google">`, i.e. a real browser navigation. The whole provider round-trip (Google → backend callback) stays a real navigation the entire way, so the backend's `sendRedirect(frontEndOrigin + "/")` in `OAuth2LoginSuccessHandler` actually moves the browser to `/`. Same logic applies to `OAuth2LoginFailureHandler`, which redirects to `/login?error=oauth2` instead of writing a JSON error body — nothing would be there to `fetch()` and parse it, so a JSON body would just render as raw text in the browser.

## Rule of Thumb

If a login path was triggered by `fetch()`, the backend should return a plain status/JSON response and let the frontend `navigate()`. If it was triggered by a real page navigation (`<a href>`, form without `preventDefault`), backend `sendRedirect` works as expected.