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
  
  const isMaintenance = platform.status === 'maintenance';
  const isUnavailable = platform.status === 'unavailable';
  const isHidden = platform.status === 'hidden';
  const isInactive = isMaintenance || isUnavailable;

  const content = (
    <Card className={cn(
      "premium-card group cursor-pointer h-full min-h-[160px] border border-primary/5 hover:border-primary/10 hover:shadow-xl bg-white transition-all duration-300 rounded-[2rem] overflow-hidden relative",
      isHidden && "opacity-50 ring-2 ring-dashed ring-primary/20"
    )}>
      {isInactive && (
        <div className="absolute inset-0 z-30 bg-primary/60 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-4">
           {isMaintenance ? <Icons.Settings className="h-6 w-6 text-accent mb-2 animate-spin-slow" /> : <Icons.AlertTriangle className="h-6 w-6 text-destructive mb-2" />}
           <p className="text-[9px] font-black text-white uppercase tracking-widest">
            {isMaintenance ? 'En Mantenimiento' : 'No disponible'}
           </p>
           <p className="text-[7px] font-bold text-white/70 uppercase mt-1">Regresa pronto</p>
        </div>
      )}

      <CardContent className="p-5 flex flex-col items-center text-center space-y-3 relative h-full">
        <div className="w-full flex justify-between items-center z-10">
           <Badge variant="outline" className="text-[7px] uppercase tracking-widest px-2 py-0.5 border-primary/10 bg-white/80 font-black">
            {platform.category}
          </Badge>
          {isHidden && (
            <Badge variant="destructive" className="text-[7px] font-black tracking-widest">OCULTO</Badge>
          )}
          {isByCostaSol && !isInactive && !isHidden && (
            <div className="bg-[#AEB8A9] text-primary px-2 py-0.5 rounded-full text-[7px] font-black tracking-widest flex items-center gap-1">
              <Icons.ShieldCheck className="h-2 w-2" />
              BYCOSTASOL
            </div>
          )}
        </div>

        <div className={cn(
          "w-14 h-14 rounded-[1.2rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg",
          isByCostaSol ? "bg-[#AEB8A9]/20 text-[#132F4C]" : "bg-primary text-white"
        )}>
          <IconComponent className="h-7 w-7" />
        </div>
        
        <div className="space-y-1 flex-1 flex flex-col justify-center">
          <h3 className="text-md font-black text-primary tracking-tighter">
            {platform.name}
          </h3>
          
          <div className="relative group/desc overflow-hidden">
            <p className="text-[9px] text-muted-foreground font-medium leading-relaxed line-clamp-2 px-1 transition-opacity group-hover:opacity-0">
              {platform.description}
            </p>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white z-20 flex items-center justify-center translate-y-full group-hover:translate-y-0 duration-300">
               <p className="text-[9px] text-primary font-bold leading-tight px-1">
                {platform.description}
               </p>
            </div>
          </div>
        </div>

        {!isInactive && (
          <div className="pt-2 w-full">
            <div className="h-0.5 w-6 bg-primary/5 group-hover:w-full group-hover:bg-accent transition-all duration-500 rounded-full" />
          </div>
        )}
      </CardContent>
    </Card>
  );

  if (isInactive && !isInternal) return <div className="h-full">{content}</div>;

  if (isInternal) {
    return <Link href={platform.url} className="block h-full no-underline">{content}</Link>;
  }

  return (
    <a href={platform.url} target="_blank" rel="noopener noreferrer" className="block h-full no-underline">
      {content}
    </a>
  );
}
