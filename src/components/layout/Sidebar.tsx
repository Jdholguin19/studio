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
  ChevronLeft,
  ChevronRight,
  Building2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
      "relative hidden md:flex flex-col border-r bg-white/80 backdrop-blur-xl transition-all duration-500 ease-in-out z-50",
      isCollapsed ? "w-[80px]" : "w-[280px]"
    )}>
      <div className="flex flex-col h-full py-6">
        {/* Brand Header */}
        <div className="px-4 mb-10 overflow-hidden">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 group transition-transform hover:scale-105 active:scale-95">
              <Building2 className="h-6 w-6" />
            </div>
            {!isCollapsed && (
              <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                <h2 className="text-xl font-black text-primary tracking-tighter uppercase">HomiCS</h2>
                <p className="text-[10px] font-bold text-primary/40 tracking-[0.2em] uppercase -mt-1">CostaSol</p>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-2">
          <TooltipProvider delayDuration={0}>
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              
              return (
                <Tooltip key={item.href} delayDuration={isCollapsed ? 0 : 999999}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 group relative",
                        isActive 
                          ? "bg-primary text-white shadow-xl shadow-primary/20" 
                          : "text-primary/60 hover:bg-primary/5 hover:text-primary"
                      )}
                    >
                      <item.icon className={cn("h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110", !isCollapsed && "mr-4")} />
                      {!isCollapsed && (
                        <span className="font-bold text-sm tracking-tight">{item.label}</span>
                      )}
                      {isActive && !isCollapsed && (
                        <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      )}
                    </Link>
                  </TooltipTrigger>
                  {isCollapsed && (
                    <TooltipContent side="right" className="bg-primary text-white border-none font-bold text-xs py-2 px-3 rounded-lg shadow-xl">
                      {item.label}
                    </TooltipContent>
                  )}
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </nav>

        {/* Collapse Toggle */}
        <div className="px-3 pt-6 border-t border-primary/5">
          <Button
            variant="ghost"
            size="icon"
            className="w-full h-12 rounded-2xl bg-primary/5 hover:bg-primary/10 text-primary transition-all duration-300"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </aside>
  );
}
