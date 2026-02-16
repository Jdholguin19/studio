"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { LogOut, User, Home, ChevronRight, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean);
    return parts.map((part, index) => {
      const href = '/' + parts.slice(0, index + 1).join('/');
      return {
        label: part.charAt(0).toUpperCase() + part.slice(1),
        href
      };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary tracking-tighter">HomiCS</span>
          </Link>
          
          <nav className="hidden md:flex items-center text-sm font-medium">
            <Link href="/" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
              <Home className="h-4 w-4 mr-2" />
            </Link>
            {breadcrumbs.map((bc, i) => (
              <React.Fragment key={bc.href}>
                <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground/50" />
                <Link 
                  href={bc.href}
                  className={i === breadcrumbs.length - 1 ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary transition-colors"}
                >
                  {bc.label === 'Biblioteca' ? 'Biblioteca de Procesos' : bc.label}
                </Link>
              </React.Fragment>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex flex-col items-end text-sm">
            <span className="font-semibold text-primary">{user.name}</span>
            <span className="text-xs text-muted-foreground">{user.role}</span>
          </div>
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary border border-primary/10">
            <User className="h-5 w-5" />
          </div>
          <Button variant="ghost" size="icon" onClick={logout} className="text-muted-foreground hover:text-destructive">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}