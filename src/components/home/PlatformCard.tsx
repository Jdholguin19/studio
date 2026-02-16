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
  const developedByCostaSol = !platform.isExternal;

  const content = (
    <Card className="premium-card group cursor-pointer h-full border border-primary/5 hover:border-primary/10 hover:shadow-2xl hover:-translate-y-2 bg-white/50 backdrop-blur-sm">
      <CardContent className="p-7 flex flex-col items-center text-center space-y-6">
        {/* Visual Badge for Origin */}
        <div className="w-full flex justify-between items-center -mt-2">
           <Badge variant="outline" className="text-[9px] uppercase tracking-widest px-2 py-0 border-primary/10 bg-white/80">
            {platform.category}
          </Badge>
          <div className={cn(
            "text-[9px] font-bold px-2 py-0.5 rounded-full",
            developedByCostaSol ? "bg-accent/20 text-accent-foreground" : "bg-destructive/10 text-destructive"
          )}>
            {developedByCostaSol ? "COSTA SOL" : "EXTERNAL"}
          </div>
        </div>

        <div className={cn(
          "w-20 h-20 rounded-[2.5rem] flex items-center justify-center transition-all duration-500 group-hover:rounded-2xl group-hover:scale-110 group-hover:rotate-3 shadow-inner",
          platform.category === 'especial' ? "bg-primary text-white" : "bg-secondary/20 text-primary"
        )}>
          <IconComponent className="h-10 w-10" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-black text-primary tracking-tight group-hover:text-primary transition-colors">
            {platform.name}
          </h3>
          <p className="text-xs text-muted-foreground/80 font-medium leading-relaxed line-clamp-2 px-2">
            {platform.description}
          </p>
        </div>

        <div className="pt-2 w-full flex justify-center">
          <div className="h-1 w-12 bg-primary/5 group-hover:w-full group-hover:bg-accent transition-all duration-500 rounded-full" />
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
