'use client';

import Link from 'next/link';
import {
  Home,
  FileCheck2,
  Users,
  BookOpen,
  Info,
  Mail,
  Leaf,
  Settings,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/doc-verification', icon: FileCheck2, label: 'Doc Verification' },
  { href: '/community', icon: Users, label: 'Community' },
  { href: '/blog', icon: BookOpen, label: 'Blog' },
  { href: '/about', icon: Info, label: 'About Us' },
  { href: '/contacts', icon: Mail, label: 'Contact' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full max-h-screen flex-col gap-2 bg-card text-card-foreground">
      <div className="flex h-16 items-center border-b px-4 lg:px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="">Mannova</span>
        </Link>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                {
                  'bg-muted text-primary': pathname === item.href,
                }
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <Card>
          <CardHeader className="p-2 pt-0 md:p-4">
            <CardTitle>Sustainable Tips</CardTitle>
          </CardHeader>
          <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
            <p className="text-xs text-muted-foreground mb-2">
              New tips on crop rotation are available. Improve your soil health today!
            </p>
            <Button size="sm" className="w-full">
              Learn More
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
