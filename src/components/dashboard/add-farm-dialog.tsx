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
import { generateRandomArea, generateRandomSoilType } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface AddFarmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddFarmDialog({ open, onOpenChange }: AddFarmDialogProps) {
  const { addFarm, t } = useAppContext();
  const [selectedCropType, setSelectedCropType] = useState<string | null>(null);

  const farmSchema = z.object({
    name: z.string().min(3, t('validation.farm.name.min')),
    farmCode: z.string().length(13, t('validation.farm.code.length')),
    cropType: z.string({ required_error: t('validation.farm.cropType.required') }),
    cropName: z.string({ required_error: t('validation.farm.cropName.required') }),
  });

  const form = useForm<z.infer<typeof farmSchema>>({
    resolver: zodResolver(farmSchema),
    defaultValues: { name: '', farmCode: '' },
  });

  const cropType = form.watch("cropType");
  
  useEffect(() => {
    if (cropType !== selectedCropType) {
      setSelectedCropType(cropType);
      form.resetField("cropName");
    }
  }, [cropType, selectedCropType, form]);


  function onSubmit(values: z.infer<typeof farmSchema>) {
    const newFarm = {
      id: crypto.randomUUID(),
      name: values.name,
      farmCode: values.farmCode,
      soilType: generateRandomSoilType(),
      area: generateRandomArea(),
      crop: {
        type: values.cropType,
        name: values.cropName,
      },
      stage: 'Fallow' as const,
      harvestHistory: [],
      fertilizerHistory: [],
    };
    addFarm(newFarm);
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('addFarm.title')}</DialogTitle>
          <DialogDescription>{t('addFarm.description')}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('farm.form.name')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('farm.form.name.placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="farmCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('farm.form.code')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('farm.form.code.placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? t('farm.form.creating') : t('farm.form.create')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
