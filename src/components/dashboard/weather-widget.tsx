'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_WEATHER_DATA } from '@/lib/constants';
import { WeatherData } from '@/lib/types';
import { Sun, Cloud, CloudRain, Zap, Thermometer, Droplets, Wind } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

const weatherIcons: Record<WeatherData['condition'], React.ReactNode> = {
  Sunny: <Sun className="h-6 w-6 text-yellow-500" />,
  Cloudy: <Cloud className="h-6 w-6 text-gray-500" />,
  Rainy: <CloudRain className="h-6 w-6 text-blue-500" />,
  Stormy: <Zap className="h-6 w-6 text-purple-500" />,
};

function getWeatherAlert(forecast: WeatherData[]): string {
    const rainyDays = forecast.slice(1, 4).filter(day => day.condition === 'Rainy' || day.condition === 'Stormy');
    if (rainyDays.length > 1) {
        return `Heavy rain expected in the next few days. Consider pausing irrigation and preparing for potential waterlogging.`;
    }
    const hotDays = forecast.slice(1, 4).filter(day => day.temp > 28);
    if(hotDays.length > 1) {
        return `High temperatures are forecasted. Ensure crops are well-irrigated to prevent heat stress.`
    }
    return "Weather conditions look stable. Continue with your scheduled activities.";
}

export function WeatherWidget() {
  const today = MOCK_WEATHER_DATA[0];
  const forecast = MOCK_WEATHER_DATA.slice(1);
  const alertMessage = getWeatherAlert(MOCK_WEATHER_DATA);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Weather Overview</CardTitle>
        <CardDescription>Today's weather and 7-day forecast.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-4">
                {weatherIcons[today.condition]}
                <div>
                    <p className="text-4xl font-bold">{today.temp}°C</p>
                    <p className="text-muted-foreground">{today.condition}</p>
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
            <h4 className="font-semibold">Next 7 Days</h4>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-center">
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
          <AlertTitle className="text-primary">Weather Alert & Suggestion</AlertTitle>
          <AlertDescription>
            {alertMessage}
          </AlertDescription>
        </Alert>

      </CardContent>
    </Card>
  );
}
