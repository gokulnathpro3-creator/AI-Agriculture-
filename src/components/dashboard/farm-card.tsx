'use client';

import { Farm, FarmingStage } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FARMING_STAGES } from '@/lib/constants';
import { useAppContext } from '@/contexts/app-context';
import { Tractor, Sprout, Droplets, Wheat, Wind, Pencil, MoreVertical, Trash2, PlayCircle } from 'lucide-react';
import { Progress } from '../ui/progress';
import { useState } from 'react';
import { Button } from '../ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DeleteFarmDialog } from './delete-farm-dialog';
import { EditFarmDialog } from './edit-farm-dialog';
import { StartFarmingDialog } from './start-farming-dialog';
import { HarvestDialog } from './harvest-dialog';

const stageIcons: Record<FarmingStage, React.ReactNode> = {
    'Fallow': <Wind className="h-4 w-4 text-muted-foreground" />,
    'Ploughing': <Tractor className="h-4 w-4 text-yellow-600" />,
    'Seeding': <Sprout className="h-4 w-4 text-green-500" />,
    'Transplantation': <Sprout className="h-4 w-4 text-green-600" />,
    'Irrigation': <Droplets className="h-4 w-4 text-blue-500" />,
    'Harvesting': <Wheat className="h-4 w-4 text-amber-500" />,
};

export function FarmCard({ farm }: { farm: Farm }) {
  const { updateFarm, deleteFarm, t } = useAppContext();
  const [isStartFarmingOpen, setIsStartFarmingOpen] = useState(false);
  const [isEditFarmOpen, setIsEditFarmOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isHarvestDialogOpen, setIsHarvestDialogOpen] = useState(false);

  const currentStageInfo = FARMING_STAGES.find(s => s.name === farm.stage) || FARMING_STAGES[0];
  const currentStageName = t(`stage.${currentStageInfo.name}` as any);

  const handleStageChange = (newStage: FarmingStage) => {
    if (newStage === 'Harvesting') {
        setIsHarvestDialogOpen(true);
    } else {
        updateFarm({ ...farm, stage: newStage });
    }
  };

  const handleHarvest = (yieldAmount: number) => {
    const updatedFarm = { ...farm };
    updatedFarm.harvestHistory.push({
        crop: `${farm.crop.type} - ${farm.crop.name}`,
        yield: `${yieldAmount} ${t('harvest.yield.unit')}`,
        date: new Date().toISOString(),
        startDate: farm.startDate,
    });
    updatedFarm.stage = 'Fallow';
    updatedFarm.crop = { type: '', name: '' };
    delete updatedFarm.startDate;
    updateFarm(updatedFarm);
    setIsHarvestDialogOpen(false);
  };

  const handleDelete = () => {
    deleteFarm(farm.id);
    setIsDeleteOpen(false);
  };

  const isFallow = farm.stage === 'Fallow';

  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <CardHeader>
          <div className="flex justify-between items-start">
              <div>
                  <CardTitle>{farm.name}</CardTitle>
                  <CardDescription>{t('farmCard.code')}: {farm.farmCode}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {!isFallow && (
                  <Badge variant="secondary">{farm.crop.type}: {farm.crop.name}</Badge>
                )}
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setIsEditFarmOpen(true)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            <span>{t('farmCard.edit')}</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => setIsDeleteOpen(true)} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            <span>{t('farmCard.delete')}</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                 </DropdownMenu>
              </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">{t('farmCard.soilType')}</p>
              <p className="font-medium">{t(`soil.${farm.soilType}` as any)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{t('farmCard.area')}</p>
              <p className="font-medium">{farm.area} {t('farmCard.acres')}</p>
            </div>
          </div>
          { isFallow ? (
            <div className="text-center py-4 border-2 border-dashed rounded-lg flex flex-col items-center justify-center">
              <Button onClick={() => setIsStartFarmingOpen(true)}>
                <PlayCircle className="mr-2 h-4 w-4" />
                {t('farmCard.startFarming')}
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor={`stage-select-${farm.id}`}>{t('farmCard.stage')}</Label>
                    <div className='flex items-center gap-2'>
                        {stageIcons[farm.stage]}
                        <span className="text-sm font-medium">{currentStageName}</span>
                    </div>
                </div>
                <Progress value={currentStageInfo.progress} className="w-full h-2" />
                <Select onValueChange={(value) => handleStageChange(value as FarmingStage)} defaultValue={farm.stage}>
                    <SelectTrigger id={`stage-select-${farm.id}`} className="w-full mt-2">
                        <SelectValue placeholder={t('farmCard.updateStage')} />
                    </SelectTrigger>
                    <SelectContent>
                        {FARMING_STAGES.map((stage) => (
                            <SelectItem key={stage.name} value={stage.name} disabled={stage.name === 'Fallow'}>
                                {t(`stage.${stage.name}` as any)}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          )}
        </CardContent>
      </Card>
      <EditFarmDialog farm={farm} open={isEditFarmOpen} onOpenChange={setIsEditFarmOpen} />
      <StartFarmingDialog open={isStartFarmingOpen} onOpenChange={setIsStartFarmingOpen} farm={farm} />
      <DeleteFarmDialog farm={farm} open={isDeleteOpen} onOpenChange={setIsDeleteOpen} onDelete={handleDelete} />
      <HarvestDialog farm={farm} open={isHarvestDialogOpen} onOpenChange={setIsHarvestDialogOpen} onHarvest={handleHarvest} />
    </>
  );
}
