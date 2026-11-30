import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { ToastProvider } from '@/hooks/useToast';
import { AdminAuthProvider } from '@/hooks/useAdminAuth';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <AdminAuthProvider>
        <ToastProvider>{children}</ToastProvider>
      </AdminAuthProvider>
    </I18nextProvider>
  );
}
