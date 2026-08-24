import type { ReactNode } from 'react';

import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { AuthShowcasePanel } from './AuthShowcasePanel';

interface AuthSplitLayoutProps {
  subtitle: string;
  children: ReactNode;
}

export function AuthSplitLayout({ subtitle, children }: AuthSplitLayoutProps) {
  return (
    <div className="flex min-h-svh bg-background text-foreground">
      <div className="relative flex w-full flex-col justify-center px-6 py-12 md:w-1/2 md:px-16 lg:px-24">
        <div className="absolute top-4 right-4 md:right-6">
          <LanguageSwitcher />
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-xl font-bold">Solomon</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>

      <div className="hidden md:block md:w-1/2">
        <AuthShowcasePanel />
      </div>
    </div>
  );
}
