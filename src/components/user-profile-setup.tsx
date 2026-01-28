'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { AppLogo } from '@/components/app-logo';
import { useAppContext } from '@/contexts/app-context';

const profileSchema = z.object({
  name: z.string().min(2, 'பெயர் குறைந்தது 2 எழுத்தாவது இருக்க வேண்டும்.'),
  phone: z.string().regex(/^\d{10}$/, 'சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.'),
  pincode: z.string().regex(/^\d{6}$/, 'சரியான 6 இலக்க அஞ்சல் குறியீட்டை உள்ளிடவும்.'),
  village: z.string().min(2, 'கிராமத்தின் பெயர் தேவை.'),
  district: z.string().min(2, 'மாவட்டத்தின் பெயர் தேவை.'),
  state: z.string().min(2, 'மாநிலத்தின் பெயர் தேவை.'),
});

export function UserProfileSetup() {
  const { setUser } = useAppContext();
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      phone: '',
      pincode: '',
      village: '',
      district: '',
      state: '',
    },
  });

  function onSubmit(values: z.infer<typeof profileSchema>) {
    setUser(values);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <AppLogo className="justify-center" />
          </div>
          <CardTitle>அக்ரிவிஷனுக்கு வரவேற்கிறோம்</CardTitle>
          <CardDescription>தொடங்குவதற்கு உங்கள் கணக்கை உருவாக்கவும்.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>முழு பெயர்</FormLabel>
                    <FormControl>
                      <Input placeholder="எ.கா. குமார் ஷான்" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>தொலைபேசி எண்</FormLabel>
                      <FormControl>
                        <Input placeholder="10-இலக்க எண்" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pincode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>அஞ்சல் குறியீடு</FormLabel>
                      <FormControl>
                        <Input placeholder="6-இலக்க அஞ்சல் குறியீடு" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="village"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>கிராமம்</FormLabel>
                      <FormControl>
                        <Input placeholder="உங்கள் கிராமம்" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>மாவட்டம்</FormLabel>
                      <FormControl>
                        <Input placeholder="உங்கள் மாவட்டம்" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>மாநிலம்</FormLabel>
                    <FormControl>
                      <Input placeholder="உங்கள் மாநிலம்" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                கணக்கை உருவாக்கு
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
