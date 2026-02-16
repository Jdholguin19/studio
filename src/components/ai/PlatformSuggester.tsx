"use client"

import React, { useState } from 'react';
import { suggestPlatformForTask, SuggestPlatformForTaskOutput } from '@/ai/flows/suggest-platform-for-task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, ArrowRight, Loader2, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function PlatformSuggester() {
  const [task, setTask] = useState('');
  const [suggestion, setSuggestion] = useState<SuggestPlatformForTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggest = async () => {
    if (!task.trim()) return;
    setIsLoading(true);
    try {
      const result = await suggestPlatformForTask({ taskDescription: task });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Card className="border-none shadow-xl bg-gradient-to-br from-[#132F4C] to-[#132F4C]/80 text-white rounded-3xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles className="h-24 w-24" />
        </div>
        
        <CardContent className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center relative z-10">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-accent font-bold text-sm tracking-widest uppercase">Asistente Inteligente</span>
            </div>
            <h2 className="text-3xl font-bold">¿Qué necesitas hacer hoy?</h2>
            <p className="text-primary-foreground/80 max-w-md">
              Dime qué tarea necesitas realizar y te sugeriré la plataforma adecuada para agilizar tu flujo de trabajo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Input 
                placeholder="Ej: Necesito revisar el presupuesto del proyecto..."
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-12 rounded-xl focus:ring-accent focus:border-accent"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSuggest()}
              />
              <Button 
                onClick={handleSuggest}
                disabled={isLoading || !task.trim()}
                className="bg-accent hover:bg-accent/90 text-primary font-bold h-12 px-8 rounded-xl shrink-0"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Consultar AI"}
              </Button>
            </div>
          </div>

          {suggestion && (
            <div className="w-full md:w-80 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in shadow-2xl">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-accent uppercase mb-1">Sugerencia recomendada</p>
                  <h3 className="text-xl font-bold">{suggestion.platformName}</h3>
                </div>
                <p className="text-sm text-white/80 leading-relaxed italic">
                  "{suggestion.description}"
                </p>
                {suggestion.platformUrl.startsWith('/') ? (
                  <Link href={suggestion.platformUrl} className="flex items-center gap-2 text-accent font-bold text-sm hover:underline group">
                    Ir a la plataforma <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <a href={suggestion.platformUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent font-bold text-sm hover:underline group">
                    Ir a la plataforma <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}