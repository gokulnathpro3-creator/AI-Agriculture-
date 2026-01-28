'use client';

import { useAppContext } from '@/contexts/app-context';
import { useEffect } from 'react';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const { t } = useAppContext();

  useEffect(() => {
    document.title = t('app.title');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('app.description'));
    }
  }, [t]);

  return <>{children}</>;
}
