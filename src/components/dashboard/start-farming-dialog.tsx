'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppContext } from '@/contexts/app-context';
import { CROP_DATA } from '@/lib/constants';
import { Farm } from '@/lib/types';
import { useState, useEffect } from 'react';

interface StartFarmingDialogProps {
  farm: Farm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StartFarmingDialog({ farm, open, onOpenChange }: StartFarmingDialogProps) {
  const { updateFarm, t } = useAppContext();
  const [selectedCropType, setSelectedCropType] = useState<string | null>(null);

  const farmingSchema = z.object({
    cropType: z.string({ required_error: t('validation.farm.cropType.required') }),
    cropName: z.string({ required_error: t('validation.farm.cropName.required') }),
    startDate: z.string({ required_error: t('validation.farm.startDate.required') as string })
      .regex(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/, t('validation.farm.startDate.invalid_format') as string),
  });

  const form = useForm<z.infer<typeof farmingSchema>>({
    resolver: zodResolver(farmingSchema),
  });

  const cropType = form.watch("cropType");

  useEffect(() => {
    if (cropType !== selectedCropType) {
      setSelectedCropType(cropType);
      form.resetField("cropName");
    }
  }, [cropType, selectedCropType, form]);

  function onSubmit(values: z.infer<typeof farmingSchema>) {
    const [day, month, year] = values.startDate.split('/');
    const dateObject = new Date(`${year}-${month}-${day}`);
    
    updateFarm({
      ...farm,
      crop: {
        type: values.cropType,
        name: values.cropName,
      },
      stage: 'Ploughing', // Start new cycle
      startDate: dateObject.toISOString(),
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('startFarming.title')}</DialogTitle>
          <DialogDescription>{t('startFarming.description', { farmName: farm.name })}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('farm.form.cropType')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t('farm.form.cropType.placeholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.keys(CROP_DATA).map(type => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {cropType && (
              <FormField
                control={form.control}
                name="cropName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('farm.form.crop')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('farm.form.crop.placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CROP_DATA[cropType as keyof typeof CROP_DATA].map(name => (
                          <SelectItem key={name} value={name}>
                            {name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
             <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('farm.form.startDate')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('farm.form.startDate.placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? t('farm.form.saving') : t('farm.form.save')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
