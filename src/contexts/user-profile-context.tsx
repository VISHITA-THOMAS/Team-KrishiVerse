'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Award, Recycle, Leaf } from 'lucide-react';

// Mock user profile data
const mockProfile = {
  name: 'R. Kumar',
  email: 'r.kumar@example.com',
  farmerId: 'MN-FARM-12345',
  avatar: 'https://images.unsplash.com/photo-1615751072497-5f5169225a1f?q=80&w=1974&auto=format&fit=crop',
  joinDate: 'January 15, 2024',
  gamification: {
    totalPoints: 12530,
    leaderboardRank: 7,
    level: 5,
    levelProgress: 60, // 60%
    pointsToNextLevel: 800,
    badges: [
      { name: 'Soil Saver', description: 'Completed 10 soil health tasks', icon: 'Leaf' },
      { name: 'Water Warrior', description: 'Completed 5 water management tasks', icon: 'Droplets' },
      { name: 'Organic Champion', description: 'Completed 5 organic farming tasks', icon: 'Recycle' },
    ],
  },
};

type UserProfile = typeof mockProfile;

interface UserProfileContextType {
  profile: UserProfile;
  updateProfile: (newProfile: Partial<UserProfile>) => void;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(mockProfile);

  const updateProfile = (newProfileData: Partial<UserProfile>) => {
    setProfile(prevProfile => ({
      ...prevProfile,
      ...newProfileData,
      gamification: {
        ...prevProfile.gamification,
        ...newProfileData.gamification,
      }
    }));
  };

  return (
    <UserProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);
  if (context === undefined) {
    throw new Error('useUserProfile must be used within a UserProfileProvider');
  }
  return context;
}
