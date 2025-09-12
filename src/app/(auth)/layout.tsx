export default function AuthLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4" style={{backgroundImage: "url('https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop')"}} data-ai-hint="lush green farm">
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-lg animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}
