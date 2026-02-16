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

  const content = (
    <Card className="premium-card group cursor-pointer h-full border border-primary/5 hover:border-primary/20">
      <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
          platform.category === 'especial' ? "bg-primary text-white" : "bg-secondary/30 text-primary"
        )}>
          <IconComponent className="h-8 w-8" />
        </div>
        
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-primary group-hover:text-primary/80 transition-colors">
            {platform.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {platform.description}
          </p>
        </div>

        <Badge variant="outline" className="capitalize font-medium text-[10px] tracking-wide py-0 px-2 rounded-lg border-primary/10">
          {platform.category}
        </Badge>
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