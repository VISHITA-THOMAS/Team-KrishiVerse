'use client';

import { useState } from 'react';
import TaskItem from './task-item';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/language-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export type Task = {
  id: number;
  title: string;
  description: string;
  points: number;
  category: string;
  crop: string;
  image: string;
  imageHint: string;
};

const initialTasks: Task[] = [
  { id: 1, title: 'Check Soil Moisture', description: 'Ensure soil is moist but not waterlogged.', points: 10, category: 'Soil Health', crop: 'Paddy', image: 'https://picsum.photos/seed/soil-moisture/600/400', imageHint: 'moist soil' },
  { id: 2, title: 'Apply Organic Fertilizer', description: 'Use compost or manure to enrich the soil.', points: 25, category: 'Fertilization', crop: 'Paddy', image: 'https://picsum.photos/seed/fertilizer/600/400', imageHint: 'organic fertilizer' },
  { id: 3, title: 'Scout for Pests', description: 'Look for common pests like stem borers.', points: 15, category: 'Pest Control', crop: 'Paddy', image: 'https://picsum.photos/seed/pest-scout/600/400', imageHint: 'paddy pest' },
  { id: 4, title: 'Repair Irrigation Drip Lines', description: 'Check for leaks and clogs to conserve water.', points: 20, category: 'Water Management', crop: 'Vegetables', image: 'https://picsum.photos/seed/drip-lines/600/400', imageHint: 'drip irrigation' },
  { id: 5, title: 'Add Mulch Layer', description: 'Apply a layer of straw or leaves to retain moisture.', points: 15, category: 'Soil Health', crop: 'Vegetables', image: 'https://picsum.photos/seed/mulching/600/400', imageHint: 'mulching vegetable garden' },
  { id: 6, title: 'Prune Lower Leaves', description: 'Improve air circulation to prevent fungal diseases.', points: 10, category: 'Plant Health', crop: 'Vegetables', image: 'https://picsum.photos/seed/pruning/600/400', imageHint: 'pruning tomato plant' },
  { id: 7, title: 'Prepare Land for Planting', description: 'Plow and level the field for the upcoming season.', points: 30, category: 'Preparation', crop: 'Wheat', image: 'https://picsum.photos/seed/plowing/600/400', imageHint: 'plowing field' },
  { id: 8, title: 'Test Soil pH', description: 'Check if the soil pH is optimal for wheat growth (6.0-7.0).', points: 20, category: 'Soil Health', crop: 'Wheat', image: 'https://picsum.photos/seed/soil-ph/600/400', imageHint: 'soil test kit' },
  { id: 9, title: 'Check for Sugarcane Borers', description: 'Inspect stalks for signs of borer infestation.', points: 20, category: 'Pest Control', crop: 'Sugarcane', image: 'https://picsum.photos/seed/sugarcane-borer/600/400', imageHint: 'sugarcane pest' },
  { id: 10, title: 'Detrashing Sugarcane', description: 'Remove dry leaves to improve air circulation.', points: 15, category: 'Plant Health', crop: 'Sugarcane', image: 'https://picsum.photos/seed/sugarcane-detrash/600/400', imageHint: 'sugarcane field' },
  { id: 11, title: 'Monitor for Bollworms', description: 'Check cotton plants for bollworm eggs and larvae.', points: 20, category: 'Pest Control', crop: 'Cotton', image: 'https://picsum.photos/seed/cotton-bollworm/600/400', imageHint: 'cotton pest' },
  { id: 12, title: 'Apply Neem Oil Spray', description: 'Use neem oil as a natural insecticide for cotton.', points: 15, category: 'Pest Control', crop: 'Cotton', image: 'https://picsum.photos/seed/neem-oil/600/400', imageHint: 'natural insecticide' },
];

const crops = ['Paddy', 'Vegetables', 'Wheat', 'Sugarcane', 'Cotton'];
const cropTranslations: { [key: string]: { [lang: string]: string } } = {
  Paddy: { en: 'Paddy', ml: 'നെല്ല്' },
  Vegetables: { en: 'Vegetables', ml: 'പച്ചക്കറികൾ' },
  Wheat: { en: 'Wheat', ml: 'ഗോതമ്പ്' },
  Sugarcane: { en: 'Sugarcane', ml: 'കരിമ്പ്' },
  Cotton: { en: 'Cotton', ml: 'പരുത്തി' },
};


export default function TaskList() {
  const [selectedCrop, setSelectedCrop] = useState('Paddy');
  const { language, t } = useLanguage();
  const [pendingTasks, setPendingTasks] = useState<Task[]>(initialTasks);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);

  const handleTaskComplete = (taskId: number) => {
    const taskToMove = pendingTasks.find(t => t.id === taskId);
    if (taskToMove) {
      setPendingTasks(pendingTasks.filter(t => t.id !== taskId));
      setCompletedTasks([taskToMove, ...completedTasks]);
    }
  };

  const filteredPendingTasks = pendingTasks.filter(task => task.crop === selectedCrop);
  const filteredCompletedTasks = completedTasks.filter(task => task.crop === selectedCrop);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <CardTitle>{t('tasksTitle', 'dashboard')}</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{t('crop', 'dashboard')}:</span>
            <Select value={selectedCrop} onValueChange={setSelectedCrop}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t('selectCrop', 'dashboard')} />
              </SelectTrigger>
              <SelectContent>
                {crops.map(crop => (
                  <SelectItem key={crop} value={crop}>
                    {cropTranslations[crop][language]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="pending">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pending">{t('pendingTasks', 'dashboard')}</TabsTrigger>
            <TabsTrigger value="completed">{t('completedTasks', 'dashboard')}</TabsTrigger>
          </TabsList>
          <TabsContent value="pending" className="mt-4">
            {filteredPendingTasks.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredPendingTasks.map(task => (
                  <TaskItem key={task.id} task={task} onTaskComplete={handleTaskComplete} isCompleted={false} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">{t('noTasks', 'dashboard')}</p>
            )}
          </TabsContent>
          <TabsContent value="completed" className="mt-4">
            {filteredCompletedTasks.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredCompletedTasks.map(task => (
                  <TaskItem key={task.id} task={task} onTaskComplete={() => {}} isCompleted={true} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">{t('noCompletedTasks', 'dashboard')}</p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
