'use server';

import type { SuggestFertilizerInput, SuggestFertilizerOutput } from '@/ai/flows/ai-suggest-fertilizer';
import type { AnalyzeSoilHealthInput, AnalyzeSoilHealthOutput } from '@/ai/flows/analyze-soil-health';
import type { GetLocationFromPincodeInput, GetLocationFromPincodeOutput } from '@/ai/flows/getLocationFromPincode';

export async function generateFallbackFertilizerSuggestion(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  const { soilHealthStatus, cropType, language } = input;

  let suggestion: string;
  let reasoning: string;
  let urgency: string;

  const isTamil = language === 'ta';

  // Default suggestion
  suggestion = 'NPK 19-19-19';
  reasoning = isTamil
    ? `${cropType}-க்கு ஒரு சமச்சீர் NPK உரம் ஒரு பாதுகாப்பான தேர்வாகும்.`
    : `A balanced NPK fertilizer is a safe choice for ${cropType}.`;
  urgency = isTamil ? 'மிதமானது' : 'Moderate';

  if (soilHealthStatus.toLowerCase().includes('nitrogen: low')) {
    suggestion = isTamil ? 'யூரியா' : 'Urea';
    reasoning = isTamil
      ? `மண்ணில் நைட்ரஜன் குறைவாக உள்ளது, இது தாவர வளர்ச்சிக்கு முக்கியமானது. ${cropType}-க்கு யூரியா ஒரு நல்ல நைட்ரஜன் மூலமாகும்.`
      : `The soil is low in Nitrogen, which is crucial for plant growth. Urea is a good source of Nitrogen for ${cropType}.`;
    urgency = isTamil ? 'அதிகம்' : 'High';
  } else if (soilHealthStatus.toLowerCase().includes('phosphorus: low')) {
    suggestion = isTamil ? 'டிஏபி (டை-அமோனியம் பாஸ்பேட்)' : 'DAP (Di-Ammonium Phosphate)';
    reasoning = isTamil
      ? `மண்ணில் பாஸ்பரஸ் குறைவாக உள்ளது. ${cropType}-க்கு வேர் வளர்ச்சிக்கு டிஏபி உதவும்.`
      : `The soil is low in Phosphorus. DAP will help with root development for ${cropType}.`;
    urgency = isTamil ? 'அதிகம்' : 'High';
  } else if (soilHealthStatus.toLowerCase().includes('potassium: low')) {
    suggestion = isTamil ? 'பொட்டாஷ் உரம் (MOP)' : 'Potash (Muriate of Potash - MOP)';
    reasoning = isTamil
      ? `பொட்டாசியம் குறைவாக உள்ளது, இது ஒட்டுமொத்த தாவர ஆரோக்கியத்தையும் விளைச்சலையும் பாதிக்கலாம். ${cropType}-க்கு MOP ஒரு நல்ல மூலமாகும்.`
      : `Potassium is low, which can affect overall plant health and yield. MOP is a good source for ${cropType}.`;
    urgency = isTamil ? 'அதிகம்' : 'High';
  }
  
  const fallbackMessage = isTamil
    ? "இது AI சேவை தற்போது கிடைக்காததால் உருவாக்கப்பட்ட ஒரு பின்னடைவுப் பரிந்துரை."
    : "This is a fallback suggestion as the AI service is currently unavailable.";

  return {
    fertilizerSuggestion: suggestion,
    reasoning: `${reasoning} ${fallbackMessage}`,
    urgency: urgency,
  };
}

export async function generateFallbackSoilAnalysis(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
    const { weatherConditions, fertilizerUsage, currentCrop, language } = input;

    let overallHealth = 65;
    let nitrogen = 50;
    let phosphorus = 60;
    let potassium = 70;
    let recommendations: string;

    const isTamil = language === 'ta';

    let baseRecommendation = isTamil
        ? `தற்போதைய பயிர் (${currentCrop}) க்கு, சீரான நீர்ப்பாசனம் செய்வதை உறுதிசெய்யவும். `
        : `For ${currentCrop}, ensure consistent watering. `;
    
    let weatherRecommendation = '';
    if (weatherConditions.toLowerCase().includes('rainy')) {
        overallHealth -= 10;
        weatherRecommendation = isTamil
            ? "மழையின் காரணமாக, நீர் தேங்குவதை மற்றும் சாத்தியமான ஊட்டச்சத்து இழப்பை சரிபார்க்கவும். "
            : "Due to rainy conditions, check for waterlogging and potential nutrient runoff. ";
    }
    if (weatherConditions.toLowerCase().includes('sunny') && !weatherConditions.toLowerCase().includes('rainy')) {
        overallHealth += 5;
        weatherRecommendation = isTamil
            ? "சூரிய ஒளி நல்லது, ஆனால் மண் ஈரப்பதத்தை கண்காணிக்கவும். "
            : "Sunny weather is good, but monitor soil moisture. ";
    }

    if (fertilizerUsage.toLowerCase().includes('nitrogen') || fertilizerUsage.toLowerCase().includes('urea')) {
        nitrogen += 15;
    }
    if (fertilizerUsage.toLowerCase().includes('phosphorus') || fertilizerUsage.toLowerCase().includes('dap')) {
        phosphorus += 15;
    }
    if (fertilizerUsage.toLowerCase().includes('potassium') || fertilizerUsage.toLowerCase().includes('potash')) {
        potassium += 15;
    }

    let fertilizerRecommendation = '';
    if (fertilizerUsage.toLowerCase() === 'no recent fertilizer usage' || fertilizerUsage.toLowerCase() === 'none') {
        nitrogen -= 10;
        phosphorus -= 5;
        fertilizerRecommendation = isTamil
            ? "சமீபத்திய உரப் பயன்பாடு எதுவும் தெரிவிக்கப்படாததால், சமச்சீர் உரம் இடவும். "
            : "Consider applying a balanced fertilizer as no recent usage was reported. ";
    }
    
    nitrogen = Math.min(Math.max(nitrogen, 20), 95);
    phosphorus = Math.min(Math.max(phosphorus, 20), 95);
    potassium = Math.min(Math.max(potassium, 20), 95);
    overallHealth = Math.round((nitrogen + phosphorus + potassium) / 3);
    overallHealth = Math.min(Math.max(overallHealth, 30), 90);

    const fallbackMessage = isTamil
        ? "இது AI சேவை கிடைக்காததால் உருவாக்கப்பட்ட ஒரு பின்னடைவுப் பரிந்துரை."
        : "This is a fallback suggestion as the AI service is currently unavailable.";

    recommendations = `${baseRecommendation}${weatherRecommendation}${fertilizerRecommendation}${fallbackMessage}`;

    return {
        overallHealth,
        nitrogen,
        phosphorus,
        potassium,
        recommendations,
    };
}

export async function generateFallbackLocation(input: GetLocationFromPincodeInput): Promise<GetLocationFromPincodeOutput> {
    console.log(`Generating fallback for pincode: ${input.pincode}`);
    // This is a very basic fallback. A real app might have a local JSON file for major pincodes.
    return {
        village: "Gandhipuram",
        district: "Coimbatore",
        state: "Tamil Nadu"
    };
}
