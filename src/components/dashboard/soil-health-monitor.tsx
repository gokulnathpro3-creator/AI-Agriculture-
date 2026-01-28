'use client';

import { useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { getSoilHealthAnalysis } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, TestTube2, AlertTriangle } from 'lucide-react';
import { MOCK_WEATHER_DATA } from '@/lib/constants';
import { Badge } from '../ui/badge';

type AnalysisResult = {
  overallHealth: string;
  recommendations: string;
};

export function SoilHealthMonitor() {
  const { farms } = useAppContext();
  const { toast } = useToast();
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleAnalysis = async () => {
    if (!selectedFarmId) {
      toast({ title: 'முதலில் ஒரு பண்ணையைத் தேர்ந்தெடுக்கவும்.', variant: 'destructive' });
      return;
    }
    const farm = farms.find(f => f.id === selectedFarmId);
    if (!farm) {
      toast({ title: 'பண்ணை கண்டுபிடிக்கப்படவில்லை.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    const input = {
      harvestHistory: farm.harvestHistory.map(h => `${h.crop}: ${h.yield}`).join(', ') || 'கடந்த அறுவடை தரவு இல்லை',
      currentCrop: `${farm.crop.type} - ${farm.crop.name}`,
      weatherConditions: `வெப்பநிலை: ${MOCK_WEATHER_DATA[0].temp}°C, நிலை: ${MOCK_WEATHER_DATA[0].condition}`,
      fertilizerUsage: farm.fertilizerHistory.map(f => f.fertilizer).join(', ') || 'சமீபத்திய உரப் பயன்பாடு இல்லை',
      landAge: Math.floor(Math.random() * 20) + 5, // Random age between 5-25
    };

    try {
      const result = await getSoilHealthAnalysis(input);
      setAnalysis(result);
    } catch (error) {
      toast({ title: 'AI பகுப்பாய்வு தோல்வியடைந்தது', description: 'மண் சுகாதார பகுப்பாய்வைப் பெற முடியவில்லை. பிறகு மீண்டும் முயற்சிக்கவும்.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>மண் சுகாதார கண்காணிப்பு</CardTitle>
        <CardDescription>AI ஐப் பயன்படுத்தி உங்கள் பண்ணையின் மண் ஆரோக்கியத்தை பகுப்பாய்வு செய்யுங்கள்.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Select onValueChange={setSelectedFarmId} disabled={isLoading}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="ஒரு பண்ணையைத் தேர்ந்தெடுக்கவும்..." />
            </SelectTrigger>
            <SelectContent>
              {farms.map(farm => (
                <SelectItem key={farm.id} value={farm.id}>
                  {farm.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleAnalysis} disabled={isLoading || !selectedFarmId}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <TestTube2 className="h-4 w-4" />}
            <span className="ml-2 hidden sm:inline">பகுப்பாய்வு செய்</span>
          </Button>
        </div>

        {analysis ? (
          <div className="space-y-4 pt-4 border-t">
            <div>
              <h4 className="font-semibold">ஒட்டுமொத்த ஆரோக்கியம்</h4>
              <p className="text-sm text-muted-foreground">{analysis.overallHealth}</p>
            </div>
            <div>
              <h4 className="font-semibold">பரிந்துரைகள்</h4>
              <p className="text-sm text-muted-foreground">{analysis.recommendations}</p>
            </div>
          </div>
        ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center min-h-[150px]">
                {isLoading ? (
                    <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-2">AI பகுப்பாய்வு செய்கிறது...</p>
                    </>
                ) : (
                    <>
                        <TestTube2 className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground mt-2">ஒரு பண்ணையைத் தேர்ந்தெடுத்து பகுப்பாய்வை இயக்கவும்.</p>
                    </>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
