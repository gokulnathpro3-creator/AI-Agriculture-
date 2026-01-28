'use client';

import { Farm, FarmingStage } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FARMING_STAGES, SOIL_TYPE_TRANSLATIONS } from '@/lib/constants';
import { useAppContext } from '@/contexts/app-context';
import { Tractor, Sprout, Droplets, Wheat, Wind, Pencil } from 'lucide-react';
import { Progress } from '../ui/progress';
import { useState } from 'react';
import { EditCropDialog } from './edit-crop-dialog';
import { Button } from '../ui/button';

const stageIcons: Record<FarmingStage, React.ReactNode> = {
    'Fallow': <Wind className="h-4 w-4 text-muted-foreground" />,
    'Ploughing': <Tractor className="h-4 w-4 text-yellow-600" />,
    'Seeding': <Sprout className="h-4 w-4 text-green-500" />,
    'Transplantation': <Sprout className="h-4 w-4 text-green-600" />,
    'Irrigation': <Droplets className="h-4 w-4 text-blue-500" />,
    'Harvesting': <Wheat className="h-4 w-4 text-amber-500" />,
};

export function FarmCard({ farm }: { farm: Farm }) {
  const { updateFarm } = useAppContext();
  const [isEditCropOpen, setIsEditCropOpen] = useState(false);
  const currentStage = FARMING_STAGES.find(s => s.name === farm.stage) || FARMING_STAGES[0];

  const handleStageChange = (newStage: FarmingStage) => {
    const updatedFarm = { ...farm };
    if (newStage === 'Harvesting') {
        updatedFarm.harvestHistory.push({
            crop: `${farm.crop.type} - ${farm.crop.name}`,
            yield: `${(farm.area * (Math.random() * 1.5 + 0.5)).toFixed(2)} டன்`,
            date: new Date().toISOString(),
        });
        updatedFarm.stage = 'Fallow';
        updateFarm(updatedFarm);
    } else {
        updateFarm({ ...farm, stage: newStage });
    }
  };

  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <CardHeader>
          <div className="flex justify-between items-start">
              <div>
                  <CardTitle>{farm.name}</CardTitle>
                  <CardDescription>குறியீடு: {farm.farmCode}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{farm.crop.type}: {farm.crop.name}</Badge>
                {farm.stage === 'Fallow' && (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsEditCropOpen(true)}>
                        <Pencil className="h-4 w-4" />
                    </Button>
                )}
              </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">மண் வகை</p>
              <p className="font-medium">{SOIL_TYPE_TRANSLATIONS[farm.soilType]}</p>
            </div>
            <div>
              <p className="text-muted-foreground">பரப்பளவு</p>
              <p className="font-medium">{farm.area} ஏக்கர்</p>
            </div>
          </div>
          <div className="space-y-2">
              <div className="flex justify-between items-center">
                  <Label htmlFor={`stage-select-${farm.id}`}>விவசாய நிலை</Label>
                  <div className='flex items-center gap-2'>
                      {stageIcons[farm.stage]}
                      <span className="text-sm font-medium">{currentStage.tamil}</span>
                  </div>
              </div>
              <Progress value={currentStage.progress} className="w-full" />
              <Select onValueChange={(value) => handleStageChange(value as FarmingStage)} defaultValue={farm.stage}>
                  <SelectTrigger id={`stage-select-${farm.id}`} className="w-full mt-2">
                      <SelectValue placeholder="நிலையை புதுப்பிக்கவும்..." />
                  </SelectTrigger>
                  <SelectContent>
                      {FARMING_STAGES.map((stage) => (
                          <SelectItem key={stage.name} value={stage.name}>
                              {stage.tamil}
                          </SelectItem>
                      ))}
                  </SelectContent>
              </Select>
          </div>
        </CardContent>
      </Card>
      <EditCropDialog open={isEditCropOpen} onOpenChange={setIsEditCropOpen} farm={farm} />
    </>
  );
}
