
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
    <Card className="premium-card group cursor-pointer h-full min-h-[180px] border border-primary/5 hover:border-primary/10 hover:shadow-xl bg-white transition-all duration-300 rounded-[2rem] overflow-hidden">
      <CardContent className="p-5 flex flex-col items-center text-center space-y-4 relative h-full">
        {/* Origin Indicators */}
        <div className="w-full flex justify-between items-center z-10">
           <Badge variant="outline" className="text-[7px] uppercase tracking-widest px-2 py-0.5 border-primary/10 bg-white/80 font-black">
            {platform.category}
          </Badge>
          {isByCostaSol ? (
            <div className="bg-[#AEB8A9] text-primary px-2 py-0.5 rounded-full text-[7px] font-black tracking-widest flex items-center gap-1 shadow-sm">
              <Icons.ShieldCheck className="h-2 w-2" />
              BYCOSTASOL
            </div>
          ) : (
            <div className="bg-destructive/10 text-destructive px-2 py-0.5 rounded-full text-[7px] font-black tracking-widest shadow-sm">
              EXTERNO
            </div>
          )}
        </div>

        {/* Icon Container (Redimensionado para ahorrar espacio) */}
        <div className={cn(
          "w-16 h-16 rounded-[1.2rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg",
          isByCostaSol ? "bg-[#AEB8A9]/20 text-[#132F4C]" : "bg-primary text-white"
        )}>
          <IconComponent className="h-8 w-8" />
        </div>
        
        <div className="space-y-1.5 flex-1 flex flex-col justify-center">
          <h3 className="text-lg font-black text-primary tracking-tighter">
            {platform.name}
          </h3>
          
          {/* UX de Descripción con microinteracción de expansión */}
          <div className="relative group/desc">
            <p className="text-[10px] text-muted-foreground font-medium leading-relaxed line-clamp-2 px-2 transition-opacity group-hover:opacity-0">
              {platform.description}
            </p>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white z-20 flex items-center justify-center">
               <p className="text-[10px] text-primary font-bold leading-tight px-2 scale-95 group-hover:scale-100 transition-transform">
                {platform.description}
               </p>
            </div>
          </div>
        </div>

        <div className="pt-2 w-full">
          <div className="h-1 w-10 bg-primary/5 group-hover:w-full group-hover:bg-accent transition-all duration-500 rounded-full" />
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
