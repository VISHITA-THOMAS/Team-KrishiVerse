export default function AuthLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4" style={{backgroundImage: "url('https://picsum.photos/seed/kerala-plantation/1920/1080')"}} data-ai-hint="kerala tea plantation">
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-lg animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}
