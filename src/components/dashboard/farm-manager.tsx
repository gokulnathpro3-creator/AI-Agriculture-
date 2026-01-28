'use client';

import { useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import { FarmCard } from './farm-card';
import { AddFarmDialog } from './add-farm-dialog';

export function FarmManager() {
  const { farms } = useAppContext();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>My Farms</CardTitle>
            <CardDescription>Manage your farms and track their progress.</CardDescription>
          </div>
          <Button size="sm" onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Farm
          </Button>
        </CardHeader>
        <CardContent>
          {farms.length > 0 ? (
            <div className="space-y-4">
              {farms.map(farm => (
                <FarmCard key={farm.id} farm={farm} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">You haven't added any farms yet.</p>
              <Button variant="link" className="text-primary" onClick={() => setIsDialogOpen(true)}>
                Create your first farm
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      <AddFarmDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
