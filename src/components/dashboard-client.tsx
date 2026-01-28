'use client';

import { useEffect, useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { UserProfileSetup } from '@/components/user-profile-setup';
import { MainDashboard } from '@/components/dashboard/main-dashboard';
import { Loader2 } from 'lucide-react';

export function DashboardClient() {
  const { user } = useAppContext();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2">Loading AgriVision...</p>
      </div>
    );
  }

  if (!user) {
    return <UserProfileSetup />;
  }

  return <MainDashboard />;
}
