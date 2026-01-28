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

export function UserProfileSetup() {
  const { setUser, t } = useAppContext();

  const profileSchema = z.object({
    name: z.string().min(2, t('validation.name.min')),
    phone: z.string().regex(/^\d{10}$/, t('validation.phone.regex')),
    pincode: z.string().regex(/^\d{6}$/, t('validation.pincode.regex')),
    village: z.string().min(2, t('validation.village.min')),
    district: z.string().min(2, t('validation.district.min')),
    state: z.string().min(2, t('validation.state.min')),
  });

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
          <CardTitle>{t('setup.welcome')}</CardTitle>
          <CardDescription>{t('setup.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('setup.fullName')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('setup.fullName.placeholder')} {...field} />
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
                      <FormLabel>{t('setup.phone')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('setup.phone.placeholder')} {...field} />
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
                      <FormLabel>{t('setup.pincode')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('setup.pincode.placeholder')} {...field} />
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
                      <FormLabel>{t('setup.village')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('setup.village.placeholder')} {...field} />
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
                      <FormLabel>{t('setup.district')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('setup.district.placeholder')} {...field} />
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
                    <FormLabel>{t('setup.state')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('setup.state.placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {t('setup.createAccount')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
