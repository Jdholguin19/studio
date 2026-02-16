"use client"

import React, { useState } from 'react';
import { suggestPlatformForTask, SuggestPlatformForTaskOutput } from '@/ai/flows/suggest-platform-for-task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, ArrowRight, Loader2, Info, Users, Network } from 'lucide-react';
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
        
        <CardContent className="p-8 md:p-10 flex flex-col xl:flex-row gap-8 items-start relative z-10">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-accent font-bold text-sm tracking-widest uppercase">Asistente Inteligente</span>
            </div>
            <h2 className="text-3xl font-bold">¿Qué necesitas hacer hoy?</h2>
            <p className="text-primary-foreground/80 max-w-xl">
              Describe tu tarea y te recomendaré la herramienta adecuada, explicando su valor para tu rol y sus integraciones.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Input 
                placeholder="Ej: Necesito registrar el avance de los contratistas en obra..."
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
            <div className="w-full xl:w-[450px] bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-fade-in shadow-2xl space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-bold text-accent uppercase mb-1">Recomendación</p>
                  <h3 className="text-2xl font-bold">{suggestion.platformName}</h3>
                </div>
                {suggestion.platformUrl.startsWith('/') ? (
                  <Link href={suggestion.platformUrl} className="p-3 bg-accent text-primary rounded-xl hover:scale-105 transition-transform">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                ) : (
                  <a href={suggestion.platformUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-accent text-primary rounded-xl hover:scale-105 transition-transform">
                    <ArrowRight className="h-5 w-5" />
                  </a>
                )}
              </div>

              <div className="space-y-4">
                <p className="text-sm text-white/90 leading-relaxed">
                  {suggestion.description}
                </p>

                <div className="space-y-3 pt-2 border-t border-white/10">
                  <div className="flex items-start gap-2 text-xs">
                    <Users className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-accent">Relevancia por Rol:</span>
                      <p className="text-white/70">{suggestion.roleRelevance}</p>
                    </div>
                  </div>

                  {suggestion.integrationContext && (
                    <div className="flex items-start gap-2 text-xs">
                      <Network className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      <div>
                        <span className="font-bold text-accent">Integración:</span>
                        <p className="text-white/70">{suggestion.integrationContext}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}