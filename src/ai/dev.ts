'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-soil-health.ts';
import '@/ai/flows/ai-suggest-fertilizer.ts';
import '@/ai/flows/get-weather-forecast.ts';
import '@/ai/flows/getLocationFromPincode.ts';
