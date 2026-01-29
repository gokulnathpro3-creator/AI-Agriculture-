'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherData } from '@/lib/types';
import { Sun, Cloud, CloudRain, Zap, Droplets, Wind } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { useAppContext } from '@/contexts/app-context';

const weatherIcons: Record<WeatherData['condition'], React.ReactNode> = {
  Sunny: <Sun className="h-6 w-6 text-yellow-500" />,
  Cloudy: <Cloud className="h-6 w-6 text-gray-500" />,
  Rainy: <CloudRain className="h-6 w-6 text-blue-500" />,
  Stormy: <Zap className="h-6 w-6 text-purple-500" />,
};

function getWeatherAlert(forecast: WeatherData[], t: Function): string {
    if (!forecast || forecast.length === 0) return t('weather.alert.stable');
    const rainyDays = forecast.slice(1, 4).filter(day => day.condition === 'Rainy' || day.condition === 'Stormy');
    if (rainyDays.length > 1) {
        return t('weather.alert.rain');
    }
    const hotDays = forecast.slice(1, 4).filter(day => day.temp > 28);
    if(hotDays.length > 1) {
        return t('weather.alert.hot');
    }
    return t('weather.alert.stable');
}

export function WeatherWidget() {
  const { t, weatherData } = useAppContext();
  
  if (!weatherData || weatherData.length === 0) {
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>{t('weather.title')}</CardTitle>
                <CardDescription>{t('weather.description')}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-64">
                <p className="text-muted-foreground">{t('weather.noData')}</p>
            </CardContent>
        </Card>
    )
  }

  const today = weatherData[0];
  const forecast = weatherData.slice(1);
  const alertMessage = getWeatherAlert(weatherData, t);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{t('weather.title')}</CardTitle>
        <CardDescription>{t('weather.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-4">
                {weatherIcons[today.condition]}
                <div>
                    <p className="text-4xl font-bold">{today.temp}°C</p>
                    <p className="text-muted-foreground">{t(`condition.${today.condition}` as any)}</p>
                </div>
            </div>
            <div className="flex gap-4 mt-4 sm:mt-0 text-sm">
                <div className="flex items-center gap-1">
                    <Droplets className="h-4 w-4 text-muted-foreground" /> 
                    <span>{today.humidity}%</span>
                </div>
                <div className="flex items-center gap-1">
                    <Wind className="h-4 w-4 text-muted-foreground" /> 
                    <span>{today.windSpeed} km/h</span>
                </div>
            </div>
        </div>

        <div className="space-y-2">
            <h4 className="font-semibold">{t('weather.next7days')}</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 text-center">
            {forecast.map(day => (
                <div key={day.day} className="p-2 border rounded-lg flex flex-col items-center">
                    <p className="text-xs font-medium">{day.day}</p>
                    <div className="my-1">{weatherIcons[day.condition]}</div>
                    <p className="text-sm">{day.temp}°C</p>
                </div>
            ))}
            </div>
        </div>

        <Alert className="bg-primary/5 border-primary/20">
          <AlertCircle className="h-4 w-4 text-primary" />
          <AlertTitle className="text-primary">{t('weather.alert.title')}</AlertTitle>
          <AlertDescription>
            {alertMessage}
          </AlertDescription>
        </Alert>

      </CardContent>
    </Card>
  );
}
