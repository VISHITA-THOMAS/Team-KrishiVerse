export default function AuthLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4" style={{backgroundImage: "url('https://images.unsplash.com/photo-1523741543314-8e1e63420951?q=80&w=1974&auto=format&fit=crop')"}}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}
