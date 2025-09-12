'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserProfile } from "@/contexts/user-profile-context";
import { useLanguage } from "@/contexts/language-context";
import { Award, Leaf, Star, Trophy, Droplets, Recycle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const badgeIcons: { [key: string]: React.ComponentType<any> } = {
    Leaf: Leaf,
    Droplets: Award, // Using Award for Water-Saver as an example
    Recycle: Recycle
};


export default function ProfilePage() {
    const { profile } = useUserProfile();
    const { t } = useLanguage();

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-col items-center text-center">
                    <Avatar className="w-24 h-24 mb-4 border-4 border-primary">
                        <AvatarImage src={profile.avatar} alt={profile.name} />
                        <AvatarFallback className="text-3xl">{profile.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-3xl">{profile.name}</CardTitle>
                    <CardDescription className="text-lg">{t('profileFarmerId', 'profile')}: {profile.farmerId}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                     <p className="text-muted-foreground">{t('profileJoined', 'profile')} {profile.joinDate}</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>{t('profileGamificationStats', 'profile')}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <div className="flex items-center gap-4">
                        <Star className="h-8 w-8 text-yellow-500" />
                        <div>
                            <p className="font-semibold">{t('dashboardTotalPoints', 'dashboard')}</p>
                            <p className="text-2xl font-bold">{profile.gamification.totalPoints.toLocaleString()}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <Trophy className="h-8 w-8 text-amber-600" />
                        <div>
                            <p className="font-semibold">{t('dashboardLeaderboardRank', 'dashboard')}</p>
                            <p className="text-2xl font-bold">#{profile.gamification.leaderboardRank}</p>
                        </div>
                    </div>
                    <div>
                         <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold">{t('profileLevel', 'profile')} {profile.gamification.level}</p>
                            <p className="text-sm text-muted-foreground">{profile.gamification.pointsToNextLevel} {t('profilePointsToNextLevel', 'profile')}</p>
                         </div>
                         <Progress value={profile.gamification.levelProgress} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>{t('dashboardBadgesEarned', 'dashboard')}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    {profile.gamification.badges.map((badge, index) => {
                        const IconComponent = badgeIcons[badge.icon] || Leaf;
                        return (
                            <div key={index} className="flex flex-col items-center text-center gap-2 p-4 border rounded-lg w-32">
                               <div className="p-3 bg-primary/10 rounded-full">
                                 <IconComponent className="h-8 w-8 text-primary" />
                               </div>
                               <p className="font-semibold text-sm">{t(badge.name, 'badges')}</p>
                               <p className="text-xs text-muted-foreground">{t(badge.description, 'badges')}</p>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
    )
}
