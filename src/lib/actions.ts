'use server';

import { analyzeSoilHealth, AnalyzeSoilHealthInput, AnalyzeSoilHealthOutput } from '@/ai/flows/analyze-soil-health';
import { suggestFertilizer, SuggestFertilizerInput, SuggestFertilizerOutput } from '@/ai/flows/ai-suggest-fertilizer';
import { generateFallbackFertilizerSuggestion, generateFallbackSoilAnalysis } from './fallback-generators';

export async function getSoilHealthAnalysis(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
  try {
    return await analyzeSoilHealth(input);
  } catch (error) {
    console.error("AI service for soil health analysis failed. Using fallback.", error);
    return generateFallbackSoilAnalysis(input);
  }
}

export async function getFertilizerSuggestion(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  try {
    return await suggestFertilizer(input);
  } catch (error) {
    console.error("AI service for fertilizer suggestion failed. Using fallback.", error);
    return generateFallbackFertilizerSuggestion(input);
  }
}
