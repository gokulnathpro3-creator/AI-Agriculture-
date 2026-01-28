'use client';

import { AppHeader } from '@/components/header';
import { FarmManager } from './farm-manager';
import { WidgetsPanel } from './widgets-panel';
import { FertilizerHistory } from './transaction-history';
import { HarvestHistory } from './harvest-history';

export function MainDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4 md:gap-8">
            <FarmManager />
            <HarvestHistory />
            <FertilizerHistory />
          </div>
          <div className="flex flex-col gap-4 md:gap-8">
            <WidgetsPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
