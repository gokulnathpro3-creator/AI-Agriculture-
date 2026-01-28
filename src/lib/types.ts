export type UserProfile = {
  name: string;
  phone: string;
  pincode: string;
  village: string;
  district: string;
  state: string;
};

export type FarmingStage = 'Ploughing' | 'Seeding' | 'Transplantation' | 'Irrigation' | 'Harvesting' | 'Fallow';

export type Farm = {
  id: string;
  name: string;
  farmCode: string;
  soilType: 'Loamy' | 'Clay' | 'Sandy' | 'Silty';
  area: number; 
  crop: {
    type: string;
    name: string;
  };
  stage: FarmingStage;
  startDate?: string;
  harvestHistory: { crop: string; yield: string; date: string; startDate?: string }[];
  fertilizerHistory: { fertilizer: string; date: string; suggestionId: string }[];
};

export type WeatherData = {
  day: string;
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Stormy';
  humidity: number;
  windSpeed: number;
};

export type Transaction = {
  id: string;
  farmId: string;
  farmName: string;
  fertilizer: string;
  date: string;
};

export type SoilAnalysisResult = {
  overallHealth: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendations: string;
};

export type FertilizerSuggestionResult = {
  fertilizerSuggestion: string;
  urgency: string;
  reasoning: string;
};
