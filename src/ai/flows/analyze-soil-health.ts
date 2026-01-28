'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing soil health based on historical data,
 * weather patterns, and fertilizer usage. It provides a clear analysis of the current soil state for farmers.
 *
 * - analyzeSoilHealth - The main function that triggers the soil health analysis flow.
 * - AnalyzeSoilHealthInput - The input type for the analyzeSoilHealth function.
 * - AnalyzeSoilHealthOutput - The output type for the analyzeSoilHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSoilHealthInputSchema = z.object({
  harvestHistory: z
    .string()
    .describe(
      'A record of past crops harvested, including type and yield (e.g., "Wheat - 5 tons, Corn - 7 tons").'
    ),
  currentCrop: z
    .string()
    .describe('The type of crop currently planted in the field (e.g., "Soybeans").'),
  weatherConditions: z
    .string()
    .describe(
      'Current weather conditions, including temperature, rainfall, and humidity (e.g., "Temperature: 25C, Rainfall: 5mm, Humidity: 70%").'
    ),
  fertilizerUsage: z
    .string()
    .describe(
      'A record of fertilizers used, including type and quantity (e.g., "Nitrogen - 100kg, Phosphorus - 50kg").'
    ),
  landAge: z
    .number()
    .describe('The age of the land in years. If unknown, estimate a random number between 1 and 100.'),
});

export type AnalyzeSoilHealthInput = z.infer<typeof AnalyzeSoilHealthInputSchema>;

const AnalyzeSoilHealthOutputSchema = z.object({
  overallHealth: z
    .string()
    .describe(
      'A summary of the overall soil health, including key components and their status (e.g., "Overall Soil Health: Moderate. Nitrogen: Low, Phosphorus: Optimal, Potassium: High").'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations for improving soil health based on the analysis (e.g., "Increase nitrogen fertilization, reduce potassium fertilization").'
    ),
});

export type AnalyzeSoilHealthOutput = z.infer<typeof AnalyzeSoilHealthOutputSchema>;

export async function analyzeSoilHealth(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
  return analyzeSoilHealthFlow(input);
}

const analyzeSoilHealthPrompt = ai.definePrompt({
  name: 'analyzeSoilHealthPrompt',
  input: {schema: AnalyzeSoilHealthInputSchema},
  output: {schema: AnalyzeSoilHealthOutputSchema},
  prompt: `You are an expert soil health analyst. Based on the following data, provide a clear analysis of the overall soil health and recommendations for improvement.

Harvest History: {{{harvestHistory}}}
Current Crop: {{{currentCrop}}}
Weather Conditions: {{{weatherConditions}}}
Fertilizer Usage: {{{fertilizerUsage}}}
Land Age: {{{landAge}}} years

Analyze the data and provide the overall soil health status, including key components (Nitrogen, Phosphorus, Potassium, pH, etc.) and their status (Low, Optimal, High).  Then, provide actionable recommendations for improving soil health.

Make sure your response follows this format:
Overall Soil Health: <summary>
Recommendations: <recommendations>`,
});

const analyzeSoilHealthFlow = ai.defineFlow(
  {
    name: 'analyzeSoilHealthFlow',
    inputSchema: AnalyzeSoilHealthInputSchema,
    outputSchema: AnalyzeSoilHealthOutputSchema,
  },
  async input => {
    const {output} = await analyzeSoilHealthPrompt(input);
    return output!;
  }
);
