"use client"

import React, { useState, useEffect } from 'react';
import { suggestPlatformForTask, SuggestPlatformForTaskOutput } from '@/ai/flows/suggest-platform-for-task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, ArrowRight, Loader2, Users, X, Minimize2, Maximize2, Map, Layout, FileSearch, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { useIsMobile } from '@/hooks/use-mobile';
import { useData } from '@/hooks/use-data';

export function PlatformSuggester() {
  const { platforms } = useData();
  const [task, setTask] = useState('');
  const [suggestion, setSuggestion] = useState<SuggestPlatformForTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const context = pathname.startsWith('/biblioteca') ? 'library' : 'dashboard';

  useEffect(() => {
    if (isMobile) setIsMinimized(true);
  }, [isMobile]);

  const handleSuggest = async () => {
    if (!task.trim()) return;
    setIsLoading(true);
    setSuggestion(null);
    setError(null);
    try {
      // Pasamos las plataformas con su contexto para que la IA tenga la información del Admin
      const result = await suggestPlatformForTask({ 
        taskDescription: task,
        context: context as 'dashboard' | 'library',
        platforms: platforms.filter(p => p.status !== 'hidden').map(p => ({
          name: p.name,
          aiContext: p.aiContext || p.description,
          url: p.url,
          category: p.category
        }))
      });
      setSuggestion(result);
    } catch (err: any) {
      setError('Servicio saturado. Reintenta en breve.');
      toast({
        title: "Error de IA",
        description: "Límite de cuota alcanzado.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectMatch = (match: any) => {
    if (suggestion) {
      setSuggestion({
        ...suggestion,
        name: match.processName || match.name,
        url: `/biblioteca/${match.processId}`,
        description: `Has seleccionado: ${match.docName}.`,
        possibleMatches: undefined
      });
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
      >
        <Sparkles className="h-6 w-6 text-accent" />
      </button>
    );
  }

  return (
    <div className={cn(
      "fixed bottom-6 right-6 z-50 transition-all duration-500",
      isMinimized ? "w-64 h-14" : "w-[calc(100%-48px)] md:w-[380px] h-auto max-h-[80vh] flex flex-col"
    )}>
      <div className="bg-primary shadow-2xl rounded-[2.5rem] overflow-hidden border border-white/10 flex flex-col">
        {/* Header */}
        <div className="p-5 flex items-center justify-between border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent rounded-xl"><Sparkles className="h-4 w-4 text-primary" /></div>
            <div className="flex flex-col">
              <span className="text-white font-black text-[11px] uppercase tracking-widest">Guía HomiCS</span>
              <span className="text-accent font-bold text-[8px] uppercase">{context === 'library' ? 'Navegación Normativa' : 'Asistente Digital'}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 hover:bg-white/10 rounded-lg"><Minimize2 className="h-3.5 w-3.5 text-white/40" /></button>
            <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg"><X className="h-3.5 w-3.5 text-white/40" /></button>
          </div>
        </div>

        {!isMinimized && (
          <div className="p-6 space-y-6 overflow-y-auto scrollbar-hide">
            {!suggestion ? (
              <div className="space-y-4">
                <p className="text-white/70 text-xs font-medium">Hola, ¿en qué puedo apoyarte hoy?</p>
                <div className="relative">
                  <Input 
                    placeholder="Ej: Necesito ver el avance de obra..."
                    className="bg-white/5 border-white/10 text-white h-12 rounded-xl"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSuggest()}
                  />
                  {isLoading && <Loader2 className="absolute right-3 top-3.5 h-5 w-5 text-accent animate-spin" />}
                </div>
                {error && <p className="text-[10px] text-destructive font-bold">{error}</p>}
                <Button 
                  onClick={handleSuggest}
                  disabled={isLoading || !task.trim()}
                  className="w-full bg-accent text-primary font-black rounded-xl h-12"
                >
                  Consultar Guía
                </Button>
              </div>
            ) : (
              <div className="animate-fade-in space-y-4">
                {suggestion.possibleMatches && (
                   <div className="grid gap-1.5">
                     {suggestion.possibleMatches.map((m, i) => (
                       <button key={i} onClick={() => handleSelectMatch(m)} className="text-[10px] p-3 bg-white/5 rounded-xl text-white hover:bg-white/10 text-left border border-white/5">
                         {m.docName}
                       </button>
                     ))}
                   </div>
                )}
                <div className="bg-white/5 p-5 rounded-[2rem] border border-white/10">
                   <h3 className="text-md font-black text-white mb-2">{suggestion.name}</h3>
                   <p className="text-[11px] text-white/60 mb-4">{suggestion.description}</p>
                   <div className="flex items-center gap-2 mb-5">
                      <Users className="h-3 w-3 text-accent" />
                      <span className="text-[9px] text-white/40 italic">{suggestion.roleRelevance}</span>
                   </div>
                   <Link 
                    href={suggestion.url} 
                    target={suggestion.url.startsWith('http') ? '_blank' : '_self'}
                    className="flex items-center justify-between p-4 bg-accent text-primary rounded-xl font-black text-xs"
                    onClick={() => { if(!suggestion.url.startsWith('http')) setSuggestion(null); }}
                   >
                     <span>Ir a la herramienta</span>
                     <ArrowRight className="h-4 w-4" />
                   </Link>
                </div>
                <button onClick={() => { setSuggestion(null); setTask(''); }} className="text-[10px] text-white/30 hover:text-white w-full flex items-center justify-center gap-2">
                  <FileSearch className="h-3 w-3" /> Nueva Consulta
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
