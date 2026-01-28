import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { SOIL_TYPES } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateRandomSoilType(): 'Loamy' | 'Clay' | 'Sandy' | 'Silty' {
  return SOIL_TYPES[Math.floor(Math.random() * SOIL_TYPES.length)];
}

export function generateRandomArea(): number {
  return parseFloat((Math.random() * 10 + 1).toFixed(2));
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "greeting.morning";
  if (hour < 18) return "greeting.afternoon";
  return "greeting.evening";
}
