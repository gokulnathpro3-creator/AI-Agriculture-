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
      toast({ title: 'Please select a farm first.', variant: 'destructive' });
      return;
    }
    if (!canSuggest) {
        toast({ title: 'Suggestion Limit Reached', description: 'You can get a new suggestion for this farm tomorrow.', variant: 'default' });
        return;
    }

    setIsLoading(true);
    setSuggestion(null);

    const input = {
      soilHealthStatus: `Overall health is moderate. Nitrogen: Low, Phosphorus: Optimal. Based on current crop: ${farm.crop.name}.`,
      cropType: farm.crop.name,
      fertilizersUsed: farm.fertilizerHistory.map(f => f.fertilizer).join(', ') || 'None',
    };

    try {
      const result = await getFertilizerSuggestion(input);
      setSuggestion(result);
    } catch (error) {
      toast({ title: 'AI Suggestion Failed', description: 'Could not get fertilizer suggestion. Please try again.', variant: 'destructive' });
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
    toast({ title: 'Usage Logged', description: `${suggestion.fertilizerSuggestion} has been added to your farm's history.` });
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>AI Fertilizer Suggestor</CardTitle>
        <CardDescription>Get smart fertilizer recommendations.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Select onValueChange={setSelectedFarmId} disabled={isLoading}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select a farm..." />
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
             <span className="ml-2 hidden sm:inline">Suggest</span>
          </Button>
        </div>

        {suggestion ? (
          <div className="space-y-4 pt-4 border-t">
            <div>
                <div className='flex justify-between items-center'>
                    <h4 className="font-semibold text-lg">{suggestion.fertilizerSuggestion}</h4>
                    <Badge variant={suggestion.urgency.toLowerCase() === 'high' || suggestion.urgency.toLowerCase() === 'immediate' ? 'destructive' : 'secondary'}>{suggestion.urgency}</Badge>
                </div>
              <p className="text-sm text-muted-foreground mt-2">{suggestion.reasoning}</p>
            </div>
            <Button onClick={handleUsage} className="w-full">
                <CheckCircle className="h-4 w-4 mr-2" />
                I've Used This
            </Button>
          </div>
        ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center min-h-[150px]">
                {isLoading ? (
                     <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-2">AI is thinking...</p>
                    </>
                ) : (
                    <>
                        <Lightbulb className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground mt-2">Select a farm to get a suggestion.</p>
                        {farm && !canSuggest && <p className="text-xs text-muted-foreground mt-1">New suggestion available tomorrow.</p>}
                    </>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
