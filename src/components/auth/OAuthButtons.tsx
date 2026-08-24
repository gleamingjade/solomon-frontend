import { useTranslation } from 'react-i18next';

import { API_BASE_URL } from '../../lib/api';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.86c2.26-2.08 3.56-5.14 3.56-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-2.98c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.3c-.25-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3V6.61H1.29A11.96 11.96 0 0 0 0 12c0 1.93.46 3.76 1.29 5.39l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

function KakaoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#3C1E1E">
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.8 1.85 5.27 4.65 6.71-.2.75-.73 2.71-.84 3.13-.13.52.19.51.4.37.17-.11 2.68-1.82 3.77-2.56.65.09 1.32.14 2.02.14 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
    </svg>
  );
}

interface OAuthButtonsProps {
  divider: string;
}

export function OAuthButtons({ divider }: OAuthButtonsProps) {
  const { t } = useTranslation();

  return (
    <>
      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        {divider}
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col gap-3">
        <a
          href={`${API_BASE_URL}/oauth2/authorization/google`}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background py-2.5 text-sm font-medium transition-colors hover:bg-muted"
        >
          <GoogleIcon />
          {t('auth.google')}
        </a>

        {/*<a*/}
        {/*  href={`${API_BASE_URL}/oauth2/authorization/kakao`}*/}
        {/*  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FEE500] py-2.5 text-sm font-medium text-[#3C1E1E] transition-opacity hover:opacity-90"*/}
        {/*>*/}
        {/*  <KakaoIcon />*/}
        {/*  {t('auth.kakao')}*/}
        {/*</a>*/}
      </div>
    </>
  );
}
