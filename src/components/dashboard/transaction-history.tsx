'use client';

import { useAppContext } from '@/contexts/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';
import { Badge } from '../ui/badge';

export function TransactionHistory() {
  const { transactions } = useAppContext();

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>உர வரலாறு</CardTitle>
        <CardDescription>நீங்கள் பயன்படுத்திய அனைத்து உரங்களின் பதிவு.</CardDescription>
      </CardHeader>
      <CardContent>
        {transactions.length > 0 ? (
          <ScrollArea className="h-72">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>பண்ணையின் பெயர்</TableHead>
                  <TableHead>உரம்</TableHead>
                  <TableHead className="text-right">பயன்படுத்தப்பட்ட தேதி</TableHead>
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
            <p className="text-muted-foreground mt-2">இன்னும் பரிவர்த்தனைகள் எதுவும் பதிவு செய்யப்படவில்லை.</p>
            <p className="text-xs text-muted-foreground">உங்கள் உர பயன்பாட்டு வரலாறு இங்கே தோன்றும்.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
