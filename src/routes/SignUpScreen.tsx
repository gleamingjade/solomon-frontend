import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import type { TFunction } from 'i18next';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { OAuthButtons } from '../components/auth/OAuthButtons';
import { API_BASE_URL } from '../lib/api';

function buildSignUpSchema(t: TFunction) {
  return z
    .object({
      email: z
        .string()
        .min(1, t('signup.emailRequired'))
        .email(t('signup.emailInvalid')),
      password: z.string().min(8, t('signup.passwordTooShort')),
      confirmPassword: z.string().min(1, t('signup.confirmPasswordRequired')),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: t('signup.passwordMismatch'),
      path: ['confirmPassword'],
    });
}

type SignUpFormValues = z.infer<ReturnType<typeof buildSignUpSchema>>;

export function SignUpScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const signUpSchema = useMemo(() => buildSignUpSchema(t), [t]);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({ resolver: zodResolver(signUpSchema) });

  async function onSubmit(values: SignUpFormValues) {
    const response = await fetch(`${API_BASE_URL}/api/member/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: values.email,
        password: values.password,
      }),
    });

    if (!response.ok) {
      setError('root', {
        message:
          response.status === 400 ? t('signup.emailTaken') : t('signup.failed'),
      });
      return;
    }

    navigate('/login');
  }

  return (
    <AuthSplitLayout subtitle={t('signup.subtitle')}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            {t('signup.emailLabel')}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            placeholder={t('signup.emailPlaceholder')}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            {t('signup.passwordLabel')}
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            {...register('password')}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            placeholder={t('signup.passwordPlaceholder')}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirmPassword" className="text-sm font-medium">
            {t('signup.confirmPasswordLabel')}
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            {...register('confirmPassword')}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            placeholder={t('signup.confirmPasswordPlaceholder')}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </p>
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
          {isSubmitting ? t('signup.submitting') : t('signup.submit')}
        </button>
      </form>

      <OAuthButtons divider={t('auth.divider')} />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('signup.haveAccountPrompt')}{' '}
        <Link
          to="/login"
          className="font-medium text-foreground hover:underline"
        >
          {t('signup.loginLink')}
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
