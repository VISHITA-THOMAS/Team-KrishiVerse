'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';
import { Star, Award, Trophy, Leaf, Droplets, Recycle, Gift } from 'lucide-react';
import { useUserProfile } from '@/contexts/user-profile-context';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Progress } from '../ui/progress';

export default function GamificationStats() {
  const { t } = useLanguage();
  const { profile } = useUserProfile();

  const nextRewardPoints = 1500; // Example: next reward goal
  const progressPercentage = Math.min((profile.gamification.totalPoints / nextRewardPoints) * 100, 100);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('totalPoints', 'dashboard')}</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{profile.gamification.totalPoints.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">{t('thisMonth', 'dashboard').replace('{points}', '2,012')}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('badgesEarned', 'dashboard')}</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
               <Leaf className="h-8 w-8 text-green-500 bg-background rounded-full p-1 border-2 border-primary" title="Soil Saver" data-ai-hint="leaf icon" />
               <Droplets className="h-8 w-8 text-blue-500 bg-background rounded-full p-1 border-2 border-primary" title="Water Warrior" data-ai-hint="water droplet" />
               <Recycle className="h-8 w-8 text-yellow-500 bg-background rounded-full p-1 border-2 border-primary" title="Compost King" data-ai-hint="recycle symbol" />
            </div>
             <p className="text-sm text-muted-foreground mt-2">{t('more', 'dashboard').replace('{count}', '2')}</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('leaderboardRank', 'dashboard')}</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">#{profile.gamification.leaderboardRank}</div>
          <p className="text-xs text-muted-foreground">{t('topPercent', 'dashboard').replace('{percent}', '5')}</p>
        </CardContent>
      </Card>
       <Card className="bg-primary text-primary-foreground">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('rewardsProgress', 'dashboard')}</CardTitle>
           <Gift className="h-4 w-4 text-primary-foreground" />
        </CardHeader>
        <CardContent>
           <div className="space-y-2">
            <p className="text-xs">{t('nextReward', 'dashboard')}: {t('gift_hamper', 'rewards_list')} ({nextRewardPoints} {t('points', 'rewards')})</p>
            <Progress value={progressPercentage} className="h-2 bg-primary-foreground/30" />
            <p className="text-xs font-semibold">{profile.gamification.totalPoints.toLocaleString()} / {nextRewardPoints.toLocaleString()}</p>
          </div>
          <Link href="/rewards" passHref>
            <Button size="sm" variant="secondary" className="w-full mt-3">
              {t('viewRewards', 'dashboard')}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
