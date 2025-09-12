'use client';
import AppSidebar from './app-sidebar';
import AppHeader from './app-header';
import { useLanguage } from '@/contexts/language-context';

export default function AppLayoutClient({ children }: { children: React.ReactNode }) {
    const { language, setLanguage } = useLanguage();
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <AppSidebar />
      </div>
      <div className="flex flex-col">
        <AppHeader language={language} setLanguage={setLanguage} />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
