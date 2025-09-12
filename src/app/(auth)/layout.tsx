export default function AuthLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4" style={{backgroundImage: "url('https://picsum.photos/seed/auth-bg/1920/1080')"}}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full animate-fade-in-up">
        {children}
      </div>
    </div>
  );
}
