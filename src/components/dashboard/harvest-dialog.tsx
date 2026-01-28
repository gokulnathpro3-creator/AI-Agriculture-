'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useAppContext } from '@/contexts/app-context';
import { Farm } from '@/lib/types';

interface HarvestDialogProps {
  farm: Farm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onHarvest: (yieldAmount: number) => void;
}

export function HarvestDialog({ farm, open, onOpenChange, onHarvest }: HarvestDialogProps) {
  const { t } = useAppContext();

  const harvestSchema = z.object({
    yield: z.string().refine(val => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
      message: t('validation.yield.positive') as string,
    }),
  });

  const form = useForm<z.infer<typeof harvestSchema>>({
    resolver: zodResolver(harvestSchema),
    defaultValues: { yield: '' },
  });

  function onSubmit(values: z.infer<typeof harvestSchema>) {
    onHarvest(parseFloat(values.yield));
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('harvest.title')}</DialogTitle>
          <DialogDescription>{t('harvest.description', { farmName: farm.name })}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="yield"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('harvest.yield.label')}</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                        <Input placeholder={t('harvest.yield.placeholder')} {...field} type="number" />
                        <span>{t('harvest.yield.unit')}</span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? t('harvest.saving') : t('harvest.save')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
