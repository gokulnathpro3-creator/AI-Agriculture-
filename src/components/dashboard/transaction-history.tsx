'use client';

import { useAppContext } from '@/contexts/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';
import { Badge } from '../ui/badge';

export function TransactionHistory() {
  const { transactions, t } = useAppContext();

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{t('history.title')}</CardTitle>
        <CardDescription>{t('history.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {transactions.length > 0 ? (
          <ScrollArea className="h-72">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('history.farmName')}</TableHead>
                  <TableHead>{t('history.fertilizer')}</TableHead>
                  <TableHead className="text-right">{t('history.date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map(tx => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-medium">{tx.farmName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{tx.fertilizer}</Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {new Date(tx.date).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center">
            <History className="h-8 w-8 text-muted-foreground" />
            <p className="text-muted-foreground mt-2">{t('history.noTransactions')}</p>
            <p className="text-xs text-muted-foreground">{t('history.subtext')}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
