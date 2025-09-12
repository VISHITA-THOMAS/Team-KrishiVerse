'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUserProfile } from "@/contexts/user-profile-context";
import { useLanguage } from "@/contexts/language-context";
import { Ticket, Percent, Tractor, Droplets, Gift, Sun, Leaf, CheckCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';

const rewards = [
  {
    id: 'fertilizer_discount',
    title: '50% Fertilizer/Seed Discount',
    points: 500,
    icon: Percent,
    category: 'Discounts',
    image: "https://images.unsplash.com/photo-1579301037841-39a10372b07f?q=80&w=2070&auto=format&fit=crop",
    imageHint: "farming supplies",
  },
  {
    id: 'soil_checkup',
    title: 'Free Soil Checkup',
    points: 1000,
    icon: Leaf,
    category: 'Services',
    image: "https://images.unsplash.com/photo-1617838799443-bf4c798c9fee?q=80&w=2070&auto=format&fit=crop",
    imageHint: "soil testing",
  },
  {
    id: 'machinery_rental',
    title: '20% Off Machinery Rental',
    points: 750,
    icon: Tractor,
    category: 'Discounts',
    image: "https://images.unsplash.com/photo-1470082719200-b52b8de55524?q=80&w=2072&auto=format&fit=crop",
    imageHint: "tractor plowing",
  },
  {
    id: 'gift_hamper',
    title: 'Organic Gift Hamper',
    points: 1500,
    icon: Gift,
    category: 'Products',
    image: "https://images.unsplash.com/photo-1593113630424-3863ba97334b?q=80&w=2070&auto=format&fit=crop",
    imageHint: "organic seeds compost",
  },
  {
    id: 'solar_subsidy',
    title: 'Subsidy on Solar Irrigation Pump',
    points: 5000,
    icon: Sun,
    category: 'Subsidies',
    image: "https://images.unsplash.com/photo-1621258939334-31034255393d?q=80&w=2070&auto=format&fit=crop",
    imageHint: "solar irrigation pump",
    rupeeValue: 5000,
  },
  {
    id: 'gift_card',
    title: '₹200 Farming Shop Gift Card',
    points: 2000,
    icon: Ticket,
    category: 'Vouchers',
    image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1974&auto=format&fit=crop",
    imageHint: "person paying shop",
    rupeeValue: 200,
  }
];

type Reward = typeof rewards[0];

export default function RewardsPage() {
  const { profile, updateProfile } = useUserProfile();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [isRedeemDialogOpen, setIsRedeemDialogOpen] = useState(false);

  const handleRedeemClick = (reward: Reward) => {
    if (profile.gamification.totalPoints >= reward.points) {
      setSelectedReward(reward);
      setIsRedeemDialogOpen(true);
    } else {
      toast({
        title: t('notEnoughPointsTitle', 'rewards'),
        description: t('notEnoughPointsDesc', 'rewards'),
        variant: 'destructive',
      });
    }
  };

  const confirmRedemption = () => {
    if (selectedReward) {
      updateProfile({
        gamification: {
          ...profile.gamification,
          totalPoints: profile.gamification.totalPoints - selectedReward.points,
        },
      });
      toast({
        title: t('rewardRedeemedTitle', 'rewards'),
        description: `${t('rewardRedeemedDesc', 'rewards')} ${t(selectedReward.id, 'rewards_list')}.`,
      });
      setIsRedeemDialogOpen(false);
      setSelectedReward(null);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-primary/10 border-primary">
        <CardHeader>
          <CardTitle className="text-2xl">{t('rewardsStoreTitle', 'rewards')}</CardTitle>
          <CardDescription>{t('rewardsStoreDesc', 'rewards')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary">{profile.gamification.totalPoints.toLocaleString()}</div>
          <p className="text-muted-foreground">{t('totalPoints', 'dashboard')}</p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => {
          const progress = Math.min((profile.gamification.totalPoints / reward.points) * 100, 100);
          
          return (
            <Card key={reward.id} className="flex flex-col">
              <div className="relative w-full h-48">
                 <Image src={reward.image} alt={t(reward.id, 'rewards_list')} fill style={{ objectFit: 'cover' }} className="rounded-t-lg" data-ai-hint={reward.imageHint} />
                 <div className="absolute top-2 right-2 bg-black/50 text-white text-xs font-bold p-2 rounded-full flex items-center gap-1">
                   <reward.icon className="h-4 w-4" />
                   <span>{t(reward.category, 'rewards')}</span>
                 </div>
              </div>
              <CardHeader className="flex-grow pb-2">
                <CardTitle>{t(reward.id, 'rewards_list')}</CardTitle>
                {'rupeeValue' in reward && reward.rupeeValue && (
                    <p className="text-sm text-muted-foreground">{t('worth', 'rewards')} ₹{reward.rupeeValue.toLocaleString()}</p>
                )}
              </CardHeader>
              <CardContent className="pb-4">
                  <div className="space-y-1">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground">{Math.floor(progress)}% {t('progress', 'rewards')}</p>
                  </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center bg-muted/50 p-4 rounded-b-lg">
                <div className="font-bold text-lg text-primary">{reward.points.toLocaleString()} {t('points', 'rewards')}</div>
                <Button onClick={() => handleRedeemClick(reward)} disabled={profile.gamification.totalPoints < reward.points}>
                  {t('redeem', 'rewards')}
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <Dialog open={isRedeemDialogOpen} onOpenChange={setIsRedeemDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('confirmRedemptionTitle', 'rewards')}</DialogTitle>
            <DialogDescription>
              {t('confirmRedemptionDesc', 'rewards').replace('{reward_name}', selectedReward ? t(selectedReward.id, 'rewards_list') : '').replace('{points}', selectedReward ? selectedReward.points.toLocaleString() : '')}
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 p-4 bg-muted rounded-lg text-center">
            <p className="text-sm text-muted-foreground">{t('qrCodeDesc', 'rewards')}</p>
            <div className="mt-2 p-4 bg-white rounded-md inline-block">
                <Image src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MannovaReward" alt="QR Code" width={150} height={150} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsRedeemDialogOpen(false)}>{t('cancel', 'rewards')}</Button>
            <Button onClick={confirmRedemption}>
                <CheckCircle className="mr-2 h-4 w-4" />
                {t('confirm', 'rewards')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
