import AppLayoutClient from '@/components/app-layout-client';
import { UserProfileProvider } from '@/contexts/user-profile-context';
import { Toaster } from '@/components/ui/toaster';

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <UserProfileProvider>
      <AppLayoutClient>{children}</AppLayoutClient>
      <Toaster />
    </UserProfileProvider>
  );
}
