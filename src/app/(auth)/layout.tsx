export default function AuthLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4" style={{backgroundImage: "url('https://images.unsplash.com/photo-1593717191439-65239e33816b?q=80&w=2070&auto=format&fit=crop')"}} data-ai-hint="kerala tea plantation">
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-lg animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}
