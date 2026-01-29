'use server';

import { analyzeSoilHealth, AnalyzeSoilHealthInput, AnalyzeSoilHealthOutput } from '@/ai/flows/analyze-soil-health';
import { suggestFertilizer, SuggestFertilizerInput, SuggestFertilizerOutput } from '@/ai/flows/ai-suggest-fertilizer';
import { getWeatherForecast as getWeatherForecastFlow, GetWeatherForecastInput } from '@/ai/flows/get-weather-forecast';
import { generateFallbackFertilizerSuggestion, generateFallbackSoilAnalysis, generateFallbackLocation } from './fallback-generators';
import { MOCK_WEATHER_DATA } from './constants';
import { WeatherData } from './types';
import { getLocationFromPincode as getLocationFromPincodeFlow, GetLocationFromPincodeInput, GetLocationFromPincodeOutput } from '@/ai/flows/getLocationFromPincode';

export async function getSoilHealthAnalysis(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
  try {
    return await analyzeSoilHealth(input);
  } catch (error) {
    console.error("AI service for soil health analysis failed. Using fallback.", error);
    return await generateFallbackSoilAnalysis(input);
  }
}

export async function getFertilizerSuggestion(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  try {
    return await suggestFertilizer(input);
  } catch (error) {
    console.error("AI service for fertilizer suggestion failed. Using fallback.", error);
    return await generateFallbackFertilizerSuggestion(input);
  }
}

export async function getWeatherForecast(input: GetWeatherForecastInput): Promise<WeatherData[]> {
    try {
        const result = await getWeatherForecastFlow(input);
        return result.forecast;
    } catch (error) {
        console.error("AI service for weather forecast failed. Using fallback.", error);
        return MOCK_WEATHER_DATA;
    }
}

export async function getLocationFromPincode(input: GetLocationFromPincodeInput): Promise<GetLocationFromPincodeOutput> {
  try {
    return await getLocationFromPincodeFlow(input);
  } catch (error) {
    console.error("AI service for pincode lookup failed. Using fallback.", error);
    return generateFallbackLocation(input);
  }
}
