
"use client"

import React from 'react';
import { Platform } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface PlatformCardProps {
  platform: Platform;
}

export function PlatformCard({ platform }: PlatformCardProps) {
  const IconComponent = (Icons as any)[platform.icon] || Icons.HelpCircle;
  const isInternal = platform.url.startsWith('/');
  const isByCostaSol = !platform.isExternal;

  const content = (
    <Card className="premium-card group cursor-pointer h-full border border-primary/5 hover:border-primary/10 hover:shadow-2xl hover:-translate-y-3 bg-white transition-all duration-500 rounded-[2.5rem] overflow-hidden">
      <CardContent className="p-8 flex flex-col items-center text-center space-y-6 relative">
        {/* Origin Indicators */}
        <div className="w-full flex justify-between items-center z-10">
           <Badge variant="outline" className="text-[8px] uppercase tracking-widest px-3 py-1 border-primary/10 bg-white/80 font-black">
            {platform.category}
          </Badge>
          {isByCostaSol ? (
            <div className="bg-[#AEB8A9] text-primary px-3 py-1 rounded-full text-[8px] font-black tracking-widest flex items-center gap-1 shadow-sm">
              <Icons.ShieldCheck className="h-2 w-2" />
              BYCOSTASOL
            </div>
          ) : (
            <div className="bg-destructive/10 text-destructive px-3 py-1 rounded-full text-[8px] font-black tracking-widest shadow-sm">
              EXTERNO
            </div>
          )}
        </div>

        {/* Icon Container with Custom Colors */}
        <div className={cn(
          "w-24 h-24 rounded-[2rem] flex items-center justify-center transition-all duration-700 group-hover:rounded-[1.5rem] group-hover:scale-110 group-hover:rotate-6 shadow-xl",
          isByCostaSol ? "bg-[#AEB8A9]/20 text-[#132F4C]" : "bg-primary text-white"
        )}>
          <IconComponent className="h-12 w-12" />
        </div>
        
        <div className="space-y-3">
          <h3 className="text-2xl font-black text-primary tracking-tighter group-hover:text-primary transition-colors">
            {platform.name}
          </h3>
          <p className="text-xs text-muted-foreground font-medium leading-relaxed line-clamp-2 px-4">
            {platform.description}
          </p>
        </div>

        <div className="pt-4 w-full">
          <div className="h-1.5 w-16 bg-primary/5 group-hover:w-full group-hover:bg-accent transition-all duration-700 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );

  if (isInternal) {
    return (
      <Link href={platform.url} className="block h-full no-underline">
        {content}
      </Link>
    );
  }

  return (
    <a href={platform.url} target="_blank" rel="noopener noreferrer" className="block h-full no-underline">
      {content}
    </a>
  );
}
