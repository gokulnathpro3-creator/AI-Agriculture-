'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppContext } from '@/contexts/app-context';
import { CROP_DATA } from '@/lib/constants';
import { Farm } from '@/lib/types';
import { useState, useEffect } from 'react';

const cropSchema = z.object({
  cropType: z.string({ required_error: 'பயிர் வகையைத் தேர்ந்தெடுக்கவும்.' }),
  cropName: z.string({ required_error: 'பயிரைத் தேர்ந்தெடுக்கவும்.' }),
});

interface EditCropDialogProps {
  farm: Farm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditCropDialog({ farm, open, onOpenChange }: EditCropDialogProps) {
  const { updateFarm } = useAppContext();
  const [selectedCropType, setSelectedCropType] = useState<string | null>(farm.crop.type);

  const form = useForm<z.infer<typeof cropSchema>>({
    resolver: zodResolver(cropSchema),
    defaultValues: { cropType: farm.crop.type, cropName: farm.crop.name },
  });

  const cropType = form.watch("cropType");

  useEffect(() => {
    if (cropType !== selectedCropType) {
      setSelectedCropType(cropType);
      form.resetField("cropName");
    }
  }, [cropType, selectedCropType, form]);


  function onSubmit(values: z.infer<typeof cropSchema>) {
    updateFarm({
      ...farm,
      crop: {
        type: values.cropType,
        name: values.cropName,
      },
      stage: 'Ploughing', // Start new cycle
    });
    form.reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>பயிரை மாற்றவும்</DialogTitle>
          <DialogDescription>பண்ணைக்கான புதிய பயிரைத் தேர்ந்தெடுக்கவும்: {farm.name}.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>பயிர் வகை</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="பயிர் வகையைத் தேர்ந்தெடுக்கவும்" />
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
                          <SelectValue placeholder="பயிரைத் தேர்ந்தெடுக்கவும்" />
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
                {form.formState.isSubmitting ? 'சேமிக்கிறது...' : 'சேமி'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
