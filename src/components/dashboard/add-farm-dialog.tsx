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
import { useState } from 'react';

const farmSchema = z.object({
  name: z.string().min(3, 'பண்ணையின் பெயர் குறைந்தது 3 எழுத்தாவது இருக்க வேண்டும்.'),
  farmCode: z.string().length(13, 'பண்ணை குறியீடு 13 இலக்க எண்ணாக இருக்க வேண்டும்.'),
  cropType: z.string({ required_error: 'பயிர் வகையைத் தேர்ந்தெடுக்கவும்.' }),
  cropName: z.string({ required_error: 'பயிரைத் தேர்ந்தெடுக்கவும்.' }),
});

interface AddFarmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddFarmDialog({ open, onOpenChange }: AddFarmDialogProps) {
  const { addFarm } = useAppContext();
  const [selectedCropType, setSelectedCropType] = useState<string | null>(null);

  const form = useForm<z.infer<typeof farmSchema>>({
    resolver: zodResolver(farmSchema),
    defaultValues: { name: '', farmCode: '' },
  });

  const cropType = form.watch("cropType");
  
  useState(() => {
    if (cropType !== selectedCropType) {
      setSelectedCropType(cropType);
      form.resetField("cropName");
    }
  });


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
          <DialogTitle>புதிய பண்ணையை உருவாக்கு</DialogTitle>
          <DialogDescription>உங்கள் புதிய பண்ணைக்கான விவரங்களை உள்ளிடவும்.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>பண்ணையின் பெயர்</FormLabel>
                  <FormControl>
                    <Input placeholder="எ.கா., பசுமை பள்ளத்தாக்கு" {...field} />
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
                  <FormLabel>பண்ணை குறியீடு (13 இலக்கங்கள்)</FormLabel>
                  <FormControl>
                    <Input placeholder="13 இலக்க குறியீட்டை உள்ளிடவும்" {...field} />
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
                  <FormLabel>பயிர் வகை</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="ஒரு பயிர் வகையைத் தேர்ந்தெடுக்கவும்" />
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
                    <FormLabel>பயிர்</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="ஒரு பயிரைத் தேர்ந்தெடுக்கவும்" />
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
                {form.formState.isSubmitting ? 'உருவாக்குகிறது...' : 'பண்ணையை உருவாக்கு'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
