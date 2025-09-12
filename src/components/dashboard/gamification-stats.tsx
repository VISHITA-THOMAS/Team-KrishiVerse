import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Award, Trophy, Leaf, Droplets, Recycle } from 'lucide-react';

export default function GamificationStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Points</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">12,530</div>
          <p className="text-xs text-muted-foreground">+2,012 this month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
               <Leaf className="h-8 w-8 text-green-500 bg-background rounded-full p-1 border-2 border-primary" title="Soil Saver"/>
               <Droplets className="h-8 w-8 text-blue-500 bg-background rounded-full p-1 border-2 border-primary" title="Water Warrior"/>
               <Recycle className="h-8 w-8 text-yellow-500 bg-background rounded-full p-1 border-2 border-primary" title="Compost King"/>
            </div>
             <p className="text-sm text-muted-foreground mt-2">+2 more</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Leaderboard Rank</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">#7</div>
          <p className="text-xs text-muted-foreground">Top 5% in your district</p>
        </CardContent>
      </Card>
       <Card className="bg-primary text-primary-foreground">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Challenge</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-lg font-bold">Water Savers Week</div>
          <p className="text-xs">Complete 3 water-related tasks</p>
        </CardContent>
      </Card>
    </div>
  );
}
