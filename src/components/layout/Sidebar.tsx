"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { 
  LayoutDashboard, 
  LibraryBig, 
  Settings, 
  PieChart, 
  Search,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Sidebar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  if (!user) return null;

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { label: 'Biblioteca', icon: LibraryBig, href: '/biblioteca' },
  ];

  if (user.role === 'Administrador') {
    navItems.push({ label: 'Administración', icon: Settings, href: '/admin' });
    navItems.push({ label: 'Métricas', icon: PieChart, href: '/admin' });
  }

  return (
    <aside className={cn(
      "relative hidden md:flex flex-col border-r bg-card transition-all duration-300",
      isCollapsed ? "w-20" : "w-64"
    )}>
      <div className="flex flex-col h-full py-4">
        <div className="px-4 mb-8">
          {!isCollapsed ? (
            <div className="p-3 bg-secondary/30 rounded-xl border border-secondary">
              <p className="text-xs font-bold uppercase tracking-wider text-primary/70">Centro Digital</p>
              <h2 className="text-lg font-bold text-primary">Costasol</h2>
            </div>
          ) : (
            <div className="h-10 w-10 mx-auto bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">C</div>
          )}
        </div>

        <nav className="flex-1 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center px-4 py-3 rounded-xl transition-all duration-200 group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-muted hover:text-primary"
                )}
              >
                <item.icon className={cn("h-5 w-5 shrink-0", !isCollapsed && "mr-3")} />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 pt-4 border-t">
          <Button
            variant="ghost"
            size="icon"
            className="w-full justify-center"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </aside>
  );
}