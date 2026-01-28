'use client';

import { useState } from 'react';
import { useAppContext } from '@/contexts/app-context';
import { getSoilHealthAnalysis } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, TestTube2, Leaf, Flame, Nut } from 'lucide-react';
import { MOCK_WEATHER_DATA } from '@/lib/constants';
import { Progress } from '@/components/ui/progress';

type AnalysisResult = {
  overallHealth: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendations: string;
};

const NutrientProgress = ({ name, value, icon, color }: { name: string, value: number, icon: React.ReactNode, color: string }) => {
    return (
        <div className="space-y-1">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {icon}
                    <span className="text-sm font-medium">{name}</span>
                </div>
                <span className="text-sm font-semibold">{value}%</span>
            </div>
            <Progress value={value} indicatorClassName={color} />
        </div>
    )
}

export function SoilHealthMonitor() {
  const { farms, t, language } = useAppContext();
  const { toast } = useToast();
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleAnalysis = async () => {
    if (!selectedFarmId) {
      toast({ title: t('toast.selectFarmFirst'), variant: 'destructive' });
      return;
    }
    const farm = farms.find(f => f.id === selectedFarmId);
    if (!farm) {
      toast({ title: t('toast.farmNotFound'), variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    const input = {
      harvestHistory: farm.harvestHistory.map(h => `${h.crop}: ${h.yield}`).join(', ') || 'No past harvest data',
      currentCrop: `${farm.crop.type} - ${farm.crop.name}`,
      weatherConditions: `Temperature: ${MOCK_WEATHER_DATA[0].temp}°C, Condition: ${MOCK_WEATHER_DATA[0].condition}`,
      fertilizerUsage: farm.fertilizerHistory.map(f => f.fertilizer).join(', ') || 'No recent fertilizer usage',
      landAge: Math.floor(Math.random() * 20) + 5, // Random age between 5-25
      language: language,
    };

    try {
      const result = await getSoilHealthAnalysis(input);
      setAnalysis(result);
    } catch (error) {
      toast({ title: t('soil.fail.title'), description: t('soil.fail.description'), variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg h-full">
      <CardHeader>
        <CardTitle>{t('soil.title')}</CardTitle>
        <CardDescription>{t('soil.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Select onValueChange={setSelectedFarmId} disabled={isLoading}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder={t('soil.selectFarm')} />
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
            {isLoading ? <Loader2 className="animate-spin" /> : <TestTube2 />}
            <span className="ml-2 hidden sm:inline">{t('soil.analyze')}</span>
          </Button>
        </div>

        {analysis ? (
          <div className="space-y-4 pt-4 border-t">
            <div>
              <h4 className="font-semibold text-lg mb-2">{t('soil.overallHealth')}</h4>
              <div className="flex items-center gap-4">
                  <Progress value={analysis.overallHealth} className="h-3 flex-1" />
                  <span className='font-bold text-xl'>{analysis.overallHealth}%</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <NutrientProgress name={t('soil.nitrogen')} value={analysis.nitrogen} icon={<Leaf className='text-green-500' />} color="bg-green-500" />
              <NutrientProgress name={t('soil.phosphorus')} value={analysis.phosphorus} icon={<Flame className='text-orange-500' />} color="bg-orange-500" />
              <NutrientProgress name={t('soil.potassium')} value={analysis.potassium} icon={<Nut className='text-yellow-600' />} color="bg-yellow-600" />
            </div>
            <div>
              <h4 className="font-semibold">{t('soil.recommendations')}</h4>
              <p className="text-sm text-muted-foreground">{analysis.recommendations}</p>
            </div>
          </div>
        ) : (
            <div className="text-center py-10 border-2 border-dashed rounded-lg flex flex-col items-center justify-center min-h-[240px]">
                {isLoading ? (
                    <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-2">{t('soil.analyzing')}</p>
                    </>
                ) : (
                    <>
                        <TestTube2 className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground mt-2">{t('soil.selectAndRun')}</p>
                    </>
                )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
