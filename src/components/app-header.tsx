'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Menu, Leaf } from 'lucide-react';
import AppSidebar from './app-sidebar';
import { usePathname } from 'next/navigation';

const getTitleFromPathname = (pathname: string): string => {
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname.startsWith('/doc-verification')) return 'Document Verification';
  if (pathname.startsWith('/community')) return 'Community';
  if (pathname.startsWith('/blog')) return 'Blog';
  if (pathname.startsWith('/about')) return 'About Us';
  if (pathname.startsWith('/contacts')) return 'Contact';
  if (pathname.startsWith('/(app)/dashboard')) return 'Dashboard';
  if (pathname.startsWith('/(app)/doc-verification')) return 'Document Verification';
  if (pathname.startsWith('/(app)/community')) return 'Community';
  if (pathname.startsWith('/(app)/blog')) return 'Blog';
  if (pathname.startsWith('/(app)/about')) return 'About Us';
  if (pathname.startsWith('/(app)/contacts')) return 'Contact';
  return 'AgriGain';
};

export default function AppHeader() {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 flex gap-0">
            <AppSidebar />
          </SheetContent>
        </Sheet>
      </div>

      <h1 className="text-lg font-semibold md:text-xl">{title}</h1>

      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4 justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/farmer/40/40" />
                <AvatarFallback>AG</AvatarFallback>
              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
