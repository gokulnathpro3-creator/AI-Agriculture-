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
import { getWeatherForecast, getLocationFromPincode } from '@/lib/actions';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export function UserProfileSetup() {
  const { setUser, setWeatherData, language, t } = useAppContext();
  const [isCreating, setIsCreating] = useState(false);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);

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

  const handlePincodeBlur = async (event: React.FocusEvent<HTMLInputElement>) => {
    const pincode = event.target.value;
    if (pincode.length === 6) {
      setIsFetchingLocation(true);
      try {
        const locationDetails = await getLocationFromPincode({ pincode });
        if (locationDetails) {
          form.setValue('village', locationDetails.village, { shouldValidate: true });
          form.setValue('district', locationDetails.district, { shouldValidate: true });
          form.setValue('state', locationDetails.state, { shouldValidate: true });
        }
      } catch (e) {
        console.error("Failed to fetch location from pincode", e);
        // Optionally show a toast to the user
      } finally {
        setIsFetchingLocation(false);
      }
    }
  };

  async function onSubmit(values: z.infer<typeof profileSchema>) {
    setIsCreating(true);
    try {
      const location = `${values.village}, ${values.district}, ${values.state}, ${values.pincode}`;
      const weather = await getWeatherForecast({ location, language });
      setWeatherData(weather);
    } catch (error) {
      console.error("Failed to fetch weather data on profile setup", error);
      // Even if weather fails, we should still create the user profile.
      // The weather widget will show a fallback.
    } finally {
      setUser(values);
      // No need to set isCreating to false as the component will unmount.
    }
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
                        <div className="relative">
                          <Input 
                            placeholder={t('setup.pincode.placeholder')} 
                            {...field} 
                            onBlur={handlePincodeBlur}
                          />
                          {isFetchingLocation && (
                            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin" />
                          )}
                        </div>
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
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isCreating || isFetchingLocation}>
                {isCreating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('setup.creating')}
                  </>
                ) : (
                  t('setup.createAccount')
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
