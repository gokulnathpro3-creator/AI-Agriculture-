'use server';

/**
 * @fileOverview An AI fertilizer suggestion flow based on soil health and crop information.
 *
 * - suggestFertilizer - A function that suggests fertilizer based on input.
 * - SuggestFertilizerInput - The input type for the suggestFertilizer function.
 * - SuggestFertilizerOutput - The return type for the suggestFertilizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFertilizerInputSchema = z.object({
  soilHealthStatus: z
    .string()
    .describe("The current status of the soil's health, including key component levels."),
  cropType: z.string().describe('The type of crop currently planted.'),
  fertilizersUsed: z.string().optional().describe('List of fertilizers already used.'),
});
export type SuggestFertilizerInput = z.infer<typeof SuggestFertilizerInputSchema>;

const SuggestFertilizerOutputSchema = z.object({
  fertilizerSuggestion: z.string().describe('The AI-suggested fertilizer.'),
  urgency: z.string().describe('The urgency of applying the suggested fertilizer.'),
  reasoning: z.string().describe('Explanation of why this fertilizer is suggested.'),
});
export type SuggestFertilizerOutput = z.infer<typeof SuggestFertilizerOutputSchema>;

export async function suggestFertilizer(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  return suggestFertilizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFertilizerPrompt',
  input: {schema: SuggestFertilizerInputSchema},
  output: {schema: SuggestFertilizerOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the soil health status, the type of crop planted, and fertilizers already used, suggest the most suitable fertilizer. Consider common options like Urea, DAP, Potash, and balanced NPK fertilizers. ALL YOUR OUTPUT MUST BE IN TAMIL.

Soil Health Status: {{{soilHealthStatus}}}
Crop Type: {{{cropType}}}
Fertilizers Used: {{{fertilizersUsed}}}

Provide the fertilizer suggestion, the urgency (e.g., உடனடி, அதிகம், மிதமானது, குறைவு), and a brief reasoning.

The response MUST BE IN TAMIL.`,
});

const suggestFertilizerFlow = ai.defineFlow(
  {
    name: 'suggestFertilizerFlow',
    inputSchema: SuggestFertilizerInputSchema,
    outputSchema: SuggestFertilizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
