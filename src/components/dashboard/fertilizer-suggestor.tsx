'use client';

import { useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { getFertilizerSuggestion } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lightbulb, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { MOCK_WEATHER_DATA } from '@/lib/constants';

type SuggestionResult = {
  fertilizerSuggestion: string;
  urgency: string;
  reasoning: string;
};

export function FertilizerSuggestor() {
  const { farms, addTransaction, updateFarm, lastFertilizerTimestamp, setLastFertilizerTimestamp } = useAppContext();
  const { toast } = useToast();
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestionResult | null>(null);
  
  const farm = farms.find(f => f.id === selectedFarmId);
  const canSuggest = farm && (!lastFertilizerTimestamp[farm.id] || (Date.now() - lastFertilizerTimestamp[farm.id]) > 24 * 60 * 60 * 1000);

  const handleSuggestion = async () => {
    if (!farm) {
      toast({ title: 'முதலில் ஒரு பண்ணையைத் தேர்ந்தெடுக்கவும்.', variant: 'destructive' });
      return;
    }
    if (!canSuggest) {
        toast({ title: 'பரிந்துரை வரம்பை அடைந்துவிட்டது', description: 'இந்தப் பண்ணைக்கு நாளை புதிய பரிந்துரையைப் பெறலாம்.', variant: 'default' });
        return;
    }

    setIsLoading(true);
    setSuggestion(null);

    const input = {
      soilHealthStatus: `ஒட்டுமொத்த ஆரோக்கியம் மிதமானது. நைட்ரஜன்: குறைவு, பாஸ்பரஸ்: உகந்தது. தற்போதைய பயிர்: ${farm.crop.name}.`,
      cropType: farm.crop.name,
      fertilizersUsed: farm.fertilizerHistory.map(f => f.fertilizer).join(', ') || 'None',
    };

    try {
      const result = await getFertilizerSuggestion(input);
      setSuggestion(result);
    } catch (error) {
      toast({ title: 'AI பரிந்துரை தோல்வியடைந்தது', description: 'உரப் பரிந்துரையைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUsage = () => {
    if (!farm || !suggestion) return;
    const transactionId = crypto.randomUUID();
    
    addTransaction({
        id: transactionId,
        farmId: farm.id,
        farmName: farm.name,
        fertilizer: suggestion.fertilizerSuggestion,
        date: new Date().toISOString(),
    });
    
    const updatedFarm = { ...farm };
    updatedFarm.fertilizerHistory.push({
        fertilizer: suggestion.fertilizerSuggestion,
        date: new Date().toISOString(),
        suggestionId: transactionId,
    });
    updateFarm(updatedFarm);

    setLastFertilizerTimestamp(farm.id);
    setSuggestion(null);
    toast({ title: 'பயன்பாடு பதிவு செய்யப்பட்டது', description: `${suggestion.fertilizerSuggestion} உங்கள் பண்ணையின் வரலாற்றில் சேர்க்கப்பட்டுள்ளது.` });
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>AI உரப் பரிந்துரையாளர்</CardTitle>
        <CardDescription>ஸ்மார்ட் உரப் பரிந்துரைகளைப் பெறுங்கள்.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Select onValueChange={setSelectedFarmId} disabled={isLoading}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="ஒரு பண்ணையைத் தேர்ந்தெடுக்கவும்..." />
            </SelectTrigger>
            <SelectContent>
              {farms.map(f => (
                <SelectItem key={f.id} value={f.id}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleSuggestion} disabled={isLoading || !farm || !canSuggest}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4" />}
             <span className="ml-2 hidden sm:inline">பரிந்துரை</span>
          </Button>
        </div>

        {suggestion ? (
          <div className="space-y-4 pt-4 border-t">
            <div>
                <div className='flex justify-between items-center'>
                    <h4 className="font-semibold text-lg">{suggestion.fertilizerSuggestion}</h4>
                    <Badge variant={suggestion.urgency.toLowerCase() === 'உடனடி' || suggestion.urgency.toLowerCase() === 'அதிகம்' ? 'destructive' : 'secondary'}>{suggestion.urgency}</Badge>
                </div>
              <p className="text-sm text-muted-foreground mt-2">{suggestion.reasoning}</p>
            </div>
            <Button onClick={handleUsage} className="w-full">
                <CheckCircle className="h-4 w-4 mr-2" />
                இதை நான் பயன்படுத்தினேன்
            </Button>
          </div>
        ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center min-h-[150px]">
                {isLoading ? (
                     <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-2">AI சிந்தித்துக்கொண்டிருக்கிறது...</p>
                    </>
                ) : (
                    <>
                        <Lightbulb className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground mt-2">பரிந்துரை பெற ஒரு பண்ணையைத் தேர்ந்தெடுக்கவும்.</p>
                        {farm && !canSuggest && <p className="text-xs text-muted-foreground mt-1">புதிய பரிந்துரை நாளை கிடைக்கும்.</p>}
                    </>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
