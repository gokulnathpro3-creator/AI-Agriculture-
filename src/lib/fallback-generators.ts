'use server';

import type { SuggestFertilizerInput, SuggestFertilizerOutput } from '@/ai/flows/ai-suggest-fertilizer';
import type { AnalyzeSoilHealthInput, AnalyzeSoilHealthOutput } from '@/ai/flows/analyze-soil-health';
import type { GetLocationFromPincodeInput, GetLocationFromPincodeOutput } from '@/ai/flows/getLocationFromPincode';

export async function generateFallbackFertilizerSuggestion(input: SuggestFertilizerInput): Promise<SuggestFertilizerOutput> {
  const { soilHealthStatus, cropType } = input;

  let suggestion = 'NPK 19-19-19';
  let reasoning = `${cropType}க்கு ஒரு சமச்சீர் NPK உரம் ஒரு பாதுகாப்பான தேர்வாகும்.`;
  let urgency = 'மிதமானது'; // Moderate

  if (soilHealthStatus.toLowerCase().includes('nitrogen: low')) {
    suggestion = 'யூரியா';
    reasoning = `மண்ணில் நைட்ரஜன் குறைவாக உள்ளது, இது தாவர வளர்ச்சிக்கு முக்கியமானது. ${cropType}க்கு யூரியா ஒரு நல்ல நைட்ரஜன் மூலமாகும்.`;
    urgency = 'அதிகம்'; // High
  } else if (soilHealthStatus.toLowerCase().includes('phosphorus: low')) {
    suggestion = 'டிஏபி (டை-அமோனியம் பாஸ்பேட்)';
    reasoning = `மண்ணில் பாஸ்பரஸ் குறைவாக உள்ளது. ${cropType}க்கு வேர் வளர்ச்சிக்கு டிஏபி உதவும்.`;
    urgency = 'அதிகம்'; // High
  } else if (soilHealthStatus.toLowerCase().includes('potassium: low')) {
    suggestion = 'பொட்டாஷ் உரம் (MOP)';
    reasoning = `பொட்டாசியம் குறைவாக உள்ளது, இது ஒட்டுமொத்த தாவர ஆரோக்கியத்தையும் விளைச்சலையும் பாதிக்கலாம். ${cropType}க்கு MOP ஒரு நல்ல மூலமாகும்.`;
    urgency = 'அதிகம்'; // High
  }

  return {
    fertilizerSuggestion: suggestion,
    reasoning: `${reasoning} இது AI சேவை தற்போது கிடைக்காததால் உருவாக்கப்பட்ட ஒரு பின்னடைவுப் பரிந்துரை.`,
    urgency: urgency,
  };
}

export async function generateFallbackSoilAnalysis(input: AnalyzeSoilHealthInput): Promise<AnalyzeSoilHealthOutput> {
    const { weatherConditions, fertilizerUsage, currentCrop } = input;

    let overallHealth = 65;
    let nitrogen = 50;
    let phosphorus = 60;
    let potassium = 70;
    let recommendations = `For ${currentCrop}, ensure consistent watering. `;

    if (weatherConditions.toLowerCase().includes('rainy')) {
        overallHealth -= 10;
        recommendations += "Due to rainy conditions, check for waterlogging and potential nutrient runoff. ";
    }
    if (weatherConditions.toLowerCase().includes('sunny') && !weatherConditions.toLowerCase().includes('rainy')) {
        overallHealth += 5;
        recommendations += "Sunny weather is good, but monitor soil moisture. ";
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

    if (fertilizerUsage.toLowerCase() === 'no recent fertilizer usage' || fertilizerUsage.toLowerCase() === 'none') {
        nitrogen -= 10;
        phosphorus -= 5;
        recommendations += "Consider applying a balanced fertilizer as no recent usage was reported. ";
    }
    
    nitrogen = Math.min(Math.max(nitrogen, 20), 95);
    phosphorus = Math.min(Math.max(phosphorus, 20), 95);
    potassium = Math.min(Math.max(potassium, 20), 95);
    overallHealth = Math.round((nitrogen + phosphorus + potassium) / 3);
    overallHealth = Math.min(Math.max(overallHealth, 30), 90);

    if (input.language === 'ta') {
        recommendations = `தற்போதைய பயிர் (${currentCrop}) க்கு, சீரான நீர்ப்பாசனம் செய்வதை உறுதிசெய்யவும். `;
        if (weatherConditions.toLowerCase().includes('rainy')) {
            recommendations += "மழையின் காரணமாக, நீர் தேங்குவதை மற்றும் சாத்தியமான ஊட்டச்சத்து இழப்பை சரிபார்க்கவும். ";
        }
        if (weatherConditions.toLowerCase().includes('sunny') && !weatherConditions.toLowerCase().includes('rainy')) {
             recommendations += "சூரிய ஒளி நல்லது, ஆனால் மண் ஈரப்பதத்தை கண்காணிக்கவும். ";
        }
        if (fertilizerUsage.toLowerCase() === 'no recent fertilizer usage' || fertilizerUsage.toLowerCase() === 'none') {
            recommendations += "சமீபத்திய உரப் பயன்பாடு எதுவும் தெரிவிக்கப்படாததால், சமச்சீர் உரம் இடவும். ";
        }
        recommendations += "இது AI சேவை கிடைக்காததால் உருவாக்கப்பட்ட ஒரு பின்னடைவுப் பரிந்துரை."
    } else {
        recommendations += "This is a fallback suggestion as the AI service is currently unavailable.";
    }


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
