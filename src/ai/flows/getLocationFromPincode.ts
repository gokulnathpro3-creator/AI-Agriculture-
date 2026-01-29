'use server';

/**
 * @fileOverview A Genkit flow to get location details from a pincode.
 *
 * - getLocationFromPincode - The main function that triggers the flow.
 * - GetLocationFromPincodeInput - The input type for the function.
 * - GetLocationFromPincodeOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetLocationFromPincodeInputSchema = z.object({
  pincode: z.string().length(6).describe('The 6-digit Indian pincode.'),
});
export type GetLocationFromPincodeInput = z.infer<typeof GetLocationFromPincodeInputSchema>;

const GetLocationFromPincodeOutputSchema = z.object({
  village: z.string().describe('The primary locality or village for the pincode.'),
  district: z.string().describe('The district for the pincode.'),
  state: z.string().describe('The state for the pincode.'),
});
export type GetLocationFromPincodeOutput = z.infer<typeof GetLocationFromPincodeOutputSchema>;


export async function getLocationFromPincode(input: GetLocationFromPincodeInput): Promise<GetLocationFromPincodeOutput> {
  return getLocationFromPincodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLocationFromPincodePrompt',
  input: {schema: GetLocationFromPincodeInputSchema},
  output: {schema: GetLocationFromPincodeOutputSchema},
  prompt: `You are an expert Indian postal code (pincode) lookup service with access to the most recent official postal data. For the given 6-digit pincode, provide the primary locality or village, the district, and the state. Your response must be highly accurate and reflect the correct location details.

Pincode: {{{pincode}}}

Provide only the location data in the specified JSON format, with no extra text.`,
});

const getLocationFromPincodeFlow = ai.defineFlow(
  {
    name: 'getLocationFromPincodeFlow',
    inputSchema: GetLocationFromPincodeInputSchema,
    outputSchema: GetLocationFromPincodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
