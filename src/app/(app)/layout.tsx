import AppLayoutClient from '@/components/app-layout-client';

export default function Layout({children}: {children: React.ReactNode}) {
  return <AppLayoutClient>{children}</AppLayoutClient>;
}
