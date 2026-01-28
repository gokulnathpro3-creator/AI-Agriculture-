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
import { generate13DigitCode, generateRandomArea, generateRandomSoilType } from '@/lib/utils';
import { useState } from 'react';

const farmSchema = z.object({
  name: z.string().min(3, 'Farm name must be at least 3 characters.'),
  cropType: z.string({ required_error: 'Please select a crop type.' }),
  cropName: z.string({ required_error: 'Please select a crop.' }),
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
    defaultValues: { name: '' },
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
      farmCode: generate13DigitCode(),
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
          <DialogTitle>Create a New Farm</DialogTitle>
          <DialogDescription>Enter the details for your new farm.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Farm Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Green Valley" {...field} />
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
                  <FormLabel>Crop Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a crop type" />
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
                    <FormLabel>Crop</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a crop" />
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
                {form.formState.isSubmitting ? 'Creating...' : 'Create Farm'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
