'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserProfile } from "@/contexts/user-profile-context";
import { useLanguage } from "@/contexts/language-context";
import { Award, Leaf, Star, Trophy, Droplets, Recycle, Fingerprint } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const badgeIcons: { [key: string]: React.ComponentType<any> } = {
    Leaf: Leaf,
    Droplets: Award, // Using Award for Water-Saver as an example
    Recycle: Recycle
};


export default function ProfilePage() {
    const { profile } = useUserProfile();
    const { t } = useLanguage();
    const { toast } = useToast();

    const handleRegisterBiometrics = async () => {
        try {
            // This is a mock. In a real app, you would fetch a challenge
            // from your server here.
            const challenge = new Uint8Array(32);
            window.crypto.getRandomValues(challenge);

            const credential = await navigator.credentials.create({
                publicKey: {
                    challenge,
                    rp: { name: "Mannova", id: window.location.hostname },
                    user: {
                        id: new TextEncoder().encode(profile.farmerId),
                        name: profile.email,
                        displayName: profile.name,
                    },
                    pubKeyCredParams: [{ type: "public-key", alg: -7 }], // ES256
                    authenticatorSelection: {
                        authenticatorAttachment: "platform", // or "cross-platform"
                        userVerification: "required",
                    },
                    timeout: 60000,
                    attestation: "direct"
                }
            });

            // In a real app, you would send `credential` to your server
            // for verification and storage.
            console.log("Biometric credential created:", credential);

            toast({
                title: t('biometricSuccessTitle', 'profile'),
                description: t('biometricSuccessDesc', 'profile'),
            });
        } catch (error) {
            console.error("Biometric registration failed:", error);
            toast({
                title: t('biometricErrorTitle', 'profile'),
                description: t('biometricErrorDesc', 'profile'),
                variant: 'destructive',
            });
        }
    }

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

             <Card>
                <CardHeader>
                    <CardTitle>{t('securityTitle', 'profile')}</CardTitle>
                    <CardDescription>{t('securityDesc', 'profile')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleRegisterBiometrics}>
                        <Fingerprint className="mr-2 h-4 w-4" />
                        {t('registerBiometric', 'profile')}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
