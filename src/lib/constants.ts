import type { FarmingStage, WeatherData } from './types';

export const FARMING_STAGES: { name: FarmingStage, progress: number }[] = [
  { name: 'Fallow', progress: 0 },
  { name: 'Ploughing', progress: 20 },
  { name: 'Seeding', progress: 40 },
  { name: 'Transplantation', progress: 60 },
  { name: 'Irrigation', progress: 80 },
  { name: 'Harvesting', progress: 100 },
];

export const CROP_DATA = {
  "Grains": ["Rice", "Wheat", "Corn", "Barley"],
  "Vegetables": ["Tomato", "Potato", "Onion", "Brinjal"],
  "Fruits": ["Mango", "Banana", "Papaya", "Guava"],
  "Pulses": ["Lentils", "Chickpeas", "Beans", "Peas"]
};

export const MOCK_WEATHER_DATA: WeatherData[] = [
  { day: 'Today', temp: 28, condition: 'Sunny', humidity: 65, windSpeed: 10 },
  { day: 'Tomorrow', temp: 26, condition: 'Cloudy', humidity: 70, windSpeed: 12 },
  { day: 'Day 3', temp: 24, condition: 'Rainy', humidity: 85, windSpeed: 15 },
  { day: 'Day 4', temp: 25, condition: 'Rainy', humidity: 88, windSpeed: 18 },
  { day: 'Day 5', temp: 27, condition: 'Sunny', humidity: 75, windSpeed: 11 },
  { day: 'Day 6', temp: 29, condition: 'Sunny', humidity: 60, windSpeed: 9 },
  { day: 'Day 7', temp: 28, condition: 'Cloudy', humidity: 68, windSpeed: 13 },
];

export const SOIL_TYPES: ('Loamy' | 'Clay' | 'Sandy' | 'Silty')[] = ['Loamy', 'Clay', 'Sandy', 'Silty'];
