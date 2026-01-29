'use client';

import { useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { getFertilizerSuggestion } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function FertilizerSuggestor() {
  const { 
    farms, 
    addTransaction, 
    updateFarm, 
    t,
    language,
    fertilizerSuggestions,
    setFertilizerSuggestion
  } = useAppContext();
  const { toast } = useToast();
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const farm = farms.find(f => f.id === selectedFarmId);
  const suggestion = selectedFarmId ? fertilizerSuggestions[selectedFarmId] : null;
  
  const handleSuggestion = async () => {
    if (!farm) {
      toast({ title: t('toast.selectFarmFirst'), variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setFertilizerSuggestion(farm.id, null);

    const input = {
      soilHealthStatus: `Overall health is moderate. Nitrogen: Low, Phosphorus: Optimal. Current Crop: ${farm.crop.name}.`,
      cropType: farm.crop.name,
      fertilizersUsed: farm.fertilizerHistory.map(f => f.fertilizer).join(', ') || 'None',
      language: language,
    };

    try {
      const result = await getFertilizerSuggestion(input);
      setFertilizerSuggestion(farm.id, result);
    } catch (error) {
      toast({ title: t('fertilizer.fail.title'), description: t('fertilizer.fail.description'), variant: 'destructive' });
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
    
    setFertilizerSuggestion(farm.id, null);
    toast({ title: t('fertilizer.success.title'), description: t('fertilizer.success.description', { fertilizer: suggestion.fertilizerSuggestion }) });
  };
  
  const handleDiscard = () => {
    if (!selectedFarmId) return;
    setFertilizerSuggestion(selectedFarmId, null);
  }

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>{t('fertilizer.title')}</CardTitle>
        <CardDescription>{t('fertilizer.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select onValueChange={setSelectedFarmId} disabled={isLoading}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder={t('soil.selectFarm')} />
          </SelectTrigger>
          <SelectContent>
            {farms.map(f => (
              <SelectItem key={f.id} value={f.id} disabled={f.stage === 'Fallow'}>
                {f.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {suggestion ? (
          <div className="space-y-4 pt-4 border-t">
            <div>
                <div className='flex justify-between items-center'>
                    <h4 className="font-semibold text-lg">{suggestion.fertilizerSuggestion}</h4>
                    <Badge variant={suggestion.urgency.toLowerCase() === 'உடனடி' || suggestion.urgency.toLowerCase() === 'அதிகம்' || suggestion.urgency.toLowerCase() === 'high' || suggestion.urgency.toLowerCase() === 'immediate' ? 'destructive' : 'secondary'}>{suggestion.urgency}</Badge>
                </div>
              <p className="text-sm text-muted-foreground mt-2">{suggestion.reasoning}</p>
            </div>
            <div className="flex gap-2">
                <Button onClick={handleUsage} className="w-full">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    {t('fertilizer.used')}
                </Button>
                <Button onClick={handleDiscard} className="w-full" variant="outline">
                    <XCircle className="h-4 w-4 mr-2" />
                    {t('fertilizer.discard')}
                </Button>
            </div>
          </div>
        ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center min-h-[150px]">
                {isLoading ? (
                     <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-2">{t('fertilizer.suggesting')}</p>
                    </>
                ) : (
                    <>
                      {farm ? (
                        <>
                          <Button onClick={handleSuggestion} disabled={isLoading || farm.stage === 'Fallow'}>
                            <Lightbulb className="mr-2 h-4 w-4" />
                            {t('fertilizer.getSuggestion')}
                          </Button>
                        </>
                      ) : (
                        <>
                          <Lightbulb className="h-8 w-8 text-muted-foreground" />
                          <p className="text-muted-foreground mt-2">{t('fertilizer.selectAndSuggest')}</p>
                        </>
                      )}
                    </>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
