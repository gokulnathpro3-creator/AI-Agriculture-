'use client';

import { AppLogo } from '@/components/app-logo';
import { useAppContext } from '@/contexts/app-context';
import { getGreeting } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function AppHeader() {
  const { user } = useAppContext();
  const greeting = getGreeting();

  if (!user) return null;

  const userInitial = user.name.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <AppLogo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right">
              <p className="text-sm font-medium leading-none">{greeting},</p>
              <p className="text-sm text-muted-foreground">{user.name}</p>
            </div>
            <Avatar>
              <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.name}`} alt={user.name} />
              <AvatarFallback>{userInitial}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
