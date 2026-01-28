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
    "Rice": ["White Ponni", "ADT-36", "ADT-43", "ADT-45", "CO-43", "CO-50", "BPT-5204 (Samba Masuri)"],
    "Millets": ["Pearl Millet: CO-7, CO-8", "Finger Millet: CO-13, CO-14, GPU-28", "Foxtail Millet: CO-5, CO-6", "Kodo Millet", "Little Millet"],
    "Pulses": ["Black Gram: CO-5, ADT-3", "Green Gram: CO-6, VBN-2", "Red Gram: CO-5, VBN-1"],
    "Oilseeds": ["Groundnut: TMV-7, CO-2, VRI-2", "Sesame: TMV-3, TMV-4", "Sunflower: CO-4, CO-5", "Castor: CO-1, CO-2"],
    "Sugarcane": ["COC-671", "COC-85061", "CO-86032", "CO-94012"],
    "Cotton": ["MCU-5", "MCU-7", "Surabhi", "LRA-5166"],
    "Horticulture": ["Banana: Poovan, Rasthali, Robusta, G-9", "Mango: Alphonso, Neelum, Banganapalli", "Coconut: East Coast Tall, Chowghat Orange Dwarf × Tall"],
    "Vegetables": ["Brinjal (CO-2)", "Tomato (PKM-1)", "Bhendi (CO-2)"],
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
