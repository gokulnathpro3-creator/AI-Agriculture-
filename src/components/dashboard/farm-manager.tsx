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
            <CardTitle>என் பண்ணைகள்</CardTitle>
            <CardDescription>உங்கள் பண்ணைகளை நிர்வகித்து அவற்றின் முன்னேற்றத்தைக் கண்காணிக்கவும்.</CardDescription>
          </div>
          <Button size="sm" onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            புதிய பண்ணை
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
              <p className="text-muted-foreground">நீங்கள் இன்னும் எந்த பண்ணைகளையும் சேர்க்கவில்லை.</p>
              <Button variant="link" className="text-primary" onClick={() => setIsDialogOpen(true)}>
                உங்கள் முதல் பண்ணையை உருவாக்கவும்
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      <AddFarmDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
