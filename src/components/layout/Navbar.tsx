
"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { LogOut, User, Home, ChevronRight, Menu, X, LayoutDashboard, LibraryBig, Settings, PieChart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const navItems = [
    { label: 'Ecosistema', icon: LayoutDashboard, href: '/' },
    { label: 'Biblioteca', icon: LibraryBig, href: '/biblioteca' },
  ];

  if (user.role === 'Administrador') {
    navItems.push({ label: 'Administración', icon: Settings, href: '/admin' });
    navItems.push({ label: 'Métricas', icon: PieChart, href: '/admin' });
  }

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
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-[1600px] mx-auto">
        <div className="flex items-center gap-6">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10 text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-white p-6 rounded-r-[2.5rem] border-none shadow-2xl">
                <SheetHeader className="mb-10 text-left">
                  <SheetTitle className="text-2xl font-black text-primary tracking-tighter uppercase">HomiCS</SheetTitle>
                  <p className="text-[10px] font-bold text-primary/40 tracking-[0.2em] uppercase">CostaSol Digital</p>
                </SheetHeader>
                <nav className="space-y-3">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all",
                          isActive ? "bg-primary text-white shadow-xl shadow-primary/20" : "text-primary/60 hover:bg-primary/5"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-auto pt-10 border-t border-primary/5 absolute bottom-10 left-6 right-6">
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] font-black text-primary truncate uppercase">{user.name}</span>
                      <span className="text-[9px] font-bold text-primary/40 uppercase">{user.role}</span>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black text-primary tracking-tighter uppercase">Homi<span className="text-accent">CS</span></span>
          </Link>
          
          <nav className="hidden md:flex items-center text-[10px] font-black uppercase tracking-widest">
            <Link href="/" className="flex items-center text-primary/40 hover:text-primary transition-colors">
              <Home className="h-3 w-3 mr-2" />
            </Link>
            {breadcrumbs.length > 0 ? (
              breadcrumbs.map((bc, i) => (
                <React.Fragment key={bc.href}>
                  <ChevronRight className="h-3 w-3 mx-2 text-primary/10" />
                  <Link 
                    href={bc.href}
                    className={i === breadcrumbs.length - 1 ? "text-primary font-black" : "text-primary/40 hover:text-primary transition-colors"}
                  >
                    {bc.label === 'Biblioteca' ? 'Biblioteca de Procesos' : bc.label}
                  </Link>
                </React.Fragment>
              ))
            ) : (
              <>
                <ChevronRight className="h-3 w-3 mx-2 text-primary/10" />
                <span className="text-primary font-black">Ecosistema</span>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden lg:flex flex-col items-end text-[10px]">
            <span className="font-black text-primary uppercase tracking-tight leading-none">{user.name}</span>
            <span className="text-primary/40 font-bold uppercase tracking-tighter mt-1">{user.role}</span>
          </div>
          <div className="h-10 w-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/5 hover:bg-primary hover:text-white transition-all cursor-pointer">
            <User className="h-5 w-5" />
          </div>
          <Button variant="ghost" size="icon" onClick={logout} className="text-primary/30 hover:text-destructive h-10 w-10 transition-colors">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
