'use client';

import { useAppContext } from '@/contexts/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Wheat } from 'lucide-react';

export function HarvestHistory() {
  const { farms, t } = useAppContext();

  const allHarvests = farms.flatMap(farm =>
    farm.harvestHistory.map(h => ({
      ...h,
      farmName: farm.name,
      id: `${farm.id}-${h.date}`,
    }))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{t('harvestHistory.title')}</CardTitle>
        <CardDescription>{t('harvestHistory.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {allHarvests.length > 0 ? (
          <ScrollArea className="h-72">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('harvestHistory.farmName')}</TableHead>
                  <TableHead>{t('harvestHistory.crop')}</TableHead>
                  <TableHead>{t('harvestHistory.yield')}</TableHead>
                  <TableHead>{t('harvestHistory.startDate')}</TableHead>
                  <TableHead className="text-right">{t('harvestHistory.harvestDate')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allHarvests.map(harvest => (
                  <TableRow key={harvest.id}>
                    <TableCell className="font-medium">{harvest.farmName}</TableCell>
                    <TableCell>{harvest.crop}</TableCell>
                    <TableCell>{harvest.yield}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {harvest.startDate ? new Date(harvest.startDate).toLocaleDateString() : 'N/A'}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {new Date(harvest.date).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center">
            <Wheat className="h-8 w-8 text-muted-foreground" />
            <p className="text-muted-foreground mt-2">{t('harvestHistory.noHistory')}</p>
            <p className="text-xs text-muted-foreground">{t('harvestHistory.subtext')}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
