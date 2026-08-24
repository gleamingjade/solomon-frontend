import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import './i18n';
import { RootLayout } from './routes/RootLayout';
import { HomeScreen } from './routes/HomeScreen';
import { ChatScreen } from './routes/ChatScreen';
import { LoginScreen } from './routes/LoginScreen';
import { SignUpScreen } from './routes/SignUpScreen';
import { requireAuthLoader } from './routes/authLoader';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginScreen />,
  },
  {
    path: '/signup',
    element: <SignUpScreen />,
  },
  {
    path: '/',
    element: <RootLayout />,
    loader: requireAuthLoader,
    children: [
      {
        index: true,
        element: <HomeScreen />,
      },
      {
        path: 'chat/:chatId',
        element: <ChatScreen />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
