import type { FarmingStage, WeatherData } from './types';

export const FARMING_STAGES: { name: FarmingStage, progress: number, tamil: string }[] = [
  { name: 'Fallow', progress: 0, tamil: 'தரிசு' },
  { name: 'Ploughing', progress: 20, tamil: 'உழவு' },
  { name: 'Seeding', progress: 40, tamil: 'விதைத்தல்' },
  { name: 'Transplantation', progress: 60, tamil: 'நடவு' },
  { name: 'Irrigation', progress: 80, tamil: 'நீர்ப்பாசனம்' },
  { name: 'Harvesting', progress: 100, tamil: 'அறுவடை' },
];

export const CROP_DATA = {
    "நெல்": ["வெள்ளை பொன்னி", "ADT-36", "ADT-43", "ADT-45", "CO-43", "CO-50", "BPT-5204"],
    "சிறுதானியங்கள்": ["கம்பு", "கேழ்வரகு", "தினை", "வரகு", "சாமை"],
    "பயறு வகைகள்": ["உளுந்து", "பச்சை பயறு", "துவரை"],
    "எண்ணெய் வித்துக்கள்": ["நிலக்கடலை", "எள்", "சூரியகாந்தி", "ஆமணக்கு"],
    "கரும்பு": ["COC-671", "COC-85061", "CO-86032", "CO-94012"],
    "பருத்தி": ["MCU-5", "MCU-7", "சுரபி", "LRA-5166"],
    "வாழை": ["பூவன்", "ரஸ்தாளி", "ரொபஸ்டா", "G-9"],
    "மா": ["அல்போன்சா", "நீலம்", "பங்கனப்பள்ளி"],
    "தென்னை": ["கிழக்கு கடற்கரை நெட்டை", "சௌகாத் ஆரஞ்சு குட்டை × நெட்டை"],
    "காய்கறிகள்": ["கத்தரிக்காய்", "தக்காளி", "வெண்டை"],
};

export const MOCK_WEATHER_DATA: WeatherData[] = [
  { day: 'இன்று', temp: 28, condition: 'Sunny', humidity: 65, windSpeed: 10 },
  { day: 'நாளை', temp: 26, condition: 'Cloudy', humidity: 70, windSpeed: 12 },
  { day: 'நாள் 3', temp: 24, condition: 'Rainy', humidity: 85, windSpeed: 15 },
  { day: 'நாள் 4', temp: 25, condition: 'Rainy', humidity: 88, windSpeed: 18 },
  { day: 'நாள் 5', temp: 27, condition: 'Sunny', humidity: 75, windSpeed: 11 },
  { day: 'நாள் 6', temp: 29, condition: 'Sunny', humidity: 60, windSpeed: 9 },
  { day: 'நாள் 7', temp: 28, condition: 'Cloudy', humidity: 68, windSpeed: 13 },
];

export const SOIL_TYPES: ('Loamy' | 'Clay' | 'Sandy' | 'Silty')[] = ['Loamy', 'Clay', 'Sandy', 'Silty'];

export const SOIL_TYPE_TRANSLATIONS: Record<typeof SOIL_TYPES[number], string> = {
  'Loamy': 'வண்டல் மண்',
  'Clay': 'களிமண்',
  'Sandy': 'மணல் மண்',
  'Silty': 'வண்டல் கலந்த மண்'
};

export const WEATHER_CONDITION_TRANSLATIONS: Record<WeatherData['condition'], string> = {
  'Sunny': 'வெயில்',
  'Cloudy': 'மேகமூட்டம்',
  'Rainy': 'மழை',
  'Stormy': 'புயல்',
};
