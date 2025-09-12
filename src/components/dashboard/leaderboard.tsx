'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const topFarmers = [
  { rank: 1, name: 'S. Patel', points: 15420, avatar: 'https://picsum.photos/seed/leader1/40/40' },
  { rank: 2, name: 'M. Kaur', points: 14890, avatar: 'https://picsum.photos/seed/leader2/40/40' },
  { rank: 3, name: 'V. Singh', points: 14210, avatar: 'https://picsum.photos/seed/leader3/40/40' },
  { rank: 4, name: 'A. Reddy', points: 13980, avatar: 'https://picsum.photos/seed/leader4/40/40' },
  { rank: 5, name: 'N. Desai', points: 13500, avatar: 'https://picsum.photos/seed/leader5/40/40' },
];

const currentUser = { rank: 7, name: 'R. Kumar', points: 12530, avatar: 'https://picsum.photos/seed/farmer/40/40' };

export default function Leaderboard() {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-amber-500" />
          {t('leaderboardRank', 'dashboard')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{t('topPercent', 'dashboard').replace('{percent}', '5')}</p>
        <div className="space-y-4">
          {topFarmers.map((farmer) => (
            <div key={farmer.rank} className="flex items-center gap-4">
              <div className="font-bold text-lg w-6 text-center">{farmer.rank}</div>
              <Avatar>
                <AvatarImage src={farmer.avatar} />
                <AvatarFallback>{farmer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                <p className="font-semibold">{farmer.name}</p>
              </div>
              <div className="font-bold text-primary">{farmer.points.toLocaleString()} pts</div>
            </div>
          ))}
          
          <div className="border-t-2 border-dashed my-4"></div>

           <div className="flex items-center gap-4 p-2 rounded-lg bg-primary/10">
              <div className="font-bold text-lg w-6 text-center">{currentUser.rank}</div>
              <Avatar className="border-2 border-primary">
                <AvatarImage src={currentUser.avatar} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                <p className="font-semibold">{currentUser.name} (You)</p>
              </div>
              <div className="font-bold text-primary">{currentUser.points.toLocaleString()} pts</div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
