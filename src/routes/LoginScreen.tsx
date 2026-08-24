import { useEffect, useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { TFunction } from 'i18next';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { z } from 'zod';

import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { OAuthButtons } from '../components/auth/OAuthButtons';
import { API_BASE_URL } from '../lib/api';

function buildLoginSchema(t: TFunction) {
  return z.object({
    email: z
      .string()
      .min(1, t('login.emailRequired'))
      .email(t('login.emailInvalid')),
    password: z.string().min(1, t('login.passwordRequired')),
  });
}

type LoginFormValues = z.infer<ReturnType<typeof buildLoginSchema>>;

export function LoginScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loginSchema = useMemo(() => buildLoginSchema(t), [t]);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (searchParams.get('error') === 'oauth2') {
      setError('root', { message: t('login.oauthFailed') });
    }
  }, [searchParams, setError, t]);

  async function onSubmit(values: LoginFormValues) {
    const response = await fetch(`${API_BASE_URL}/api/member/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      credentials: 'include',
      body: new URLSearchParams(values),
    });

    if (!response.ok) {
      setError('root', { message: t('login.invalidCredentials') });
      return;
    }

    navigate('/');
  }

  return (
    <AuthSplitLayout subtitle={t('login.subtitle')}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            {t('login.emailLabel')}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            placeholder={t('login.emailPlaceholder')}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            {t('login.passwordLabel')}
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            {...register('password')}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            placeholder={t('login.passwordPlaceholder')}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        {errors.root && (
          <p className="text-sm text-red-500">{errors.root.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full rounded-xl bg-accent py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? t('login.submitting') : t('login.submit')}
        </button>
      </form>

      <OAuthButtons divider={t('auth.divider')} />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('login.noAccountPrompt')}{' '}
        <Link
          to="/signup"
          className="font-medium text-foreground hover:underline"
        >
          {t('login.signUpLink')}
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
