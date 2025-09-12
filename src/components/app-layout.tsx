import AppSidebar from './app-sidebar';
import AppHeader from './app-header';

export default function AppLayout({ children }: { children: React.ReactNode, language: 'en' | 'ml', setLanguage: (lang: 'en' | 'ml') => void }) {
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
