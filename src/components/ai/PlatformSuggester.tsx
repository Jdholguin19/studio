"use client"

import React, { useState } from 'react';
import { suggestPlatformForTask, SuggestPlatformForTaskOutput } from '@/ai/flows/suggest-platform-for-task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, ArrowRight, Loader2, Users, X, Minimize2, Maximize2, Map, Layout } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function PlatformSuggester() {
  const [task, setTask] = useState('');
  const [suggestion, setSuggestion] = useState<SuggestPlatformForTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const pathname = usePathname();
  const context = pathname.startsWith('/biblioteca') ? 'library' : 'dashboard';

  const handleSuggest = async () => {
    if (!task.trim()) return;
    setIsLoading(true);
    try {
      const result = await suggestPlatformForTask({ 
        taskDescription: task,
        context: context as 'dashboard' | 'library'
      });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
      >
        <Sparkles className="h-6 w-6 text-accent" />
      </button>
    );
  }

  return (
    <div className={cn(
      "fixed bottom-6 right-6 z-50 transition-all duration-500 ease-in-out",
      isMinimized ? "w-72 h-14" : "w-[400px] h-auto"
    )}>
      <div className="bg-primary shadow-2xl rounded-[2rem] overflow-hidden border border-white/10 backdrop-blur-xl">
        {/* Header */}
        <div className="bg-primary/50 p-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-accent rounded-lg">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-[10px] uppercase tracking-widest leading-none">Guía HomiCS</span>
              <span className="text-accent font-bold text-[8px] uppercase tracking-tighter">
                {context === 'library' ? 'Modo Biblioteca' : 'Modo Dashboard'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setIsMinimized(!isMinimized)} className="p-1 hover:bg-white/10 rounded-md transition-colors">
              {isMinimized ? <Maximize2 className="h-4 w-4 text-white/60" /> : <Minimize2 className="h-4 w-4 text-white/60" />}
            </button>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-md transition-colors">
              <X className="h-4 w-4 text-white/60" />
            </button>
          </div>
        </div>

        {/* Content */}
        {!isMinimized && (
          <div className="p-6 space-y-4">
            {!suggestion ? (
              <>
                <p className="text-white/70 text-sm leading-relaxed">
                  {context === 'library' 
                    ? "¿Qué proceso o normativa buscas? Puedo indicarte dónde encontrar manuales o procedimientos."
                    : "¿Qué necesitas hacer hoy? Puedo recomendarte la herramienta ideal para tu tarea."}
                </p>
                <div className="space-y-3">
                  <Input 
                    placeholder={context === 'library' ? "Ej: Manual de identidad..." : "Ej: Grabar una reunión..."}
                    className="bg-white/10 border-white/10 text-white placeholder:text-white/30 h-10 rounded-xl"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSuggest()}
                  />
                  <Button 
                    onClick={handleSuggest}
                    disabled={isLoading || !task.trim()}
                    className="w-full bg-accent hover:bg-accent/90 text-primary font-black rounded-xl h-10"
                  >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Consultar Guía"}
                  </Button>
                </div>
              </>
            ) : (
              <div className="animate-fade-in space-y-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="flex items-center gap-2 mb-2">
                     {suggestion.suggestionType === 'platform' ? <Layout className="h-3 w-3 text-accent" /> : <Map className="h-3 w-3 text-accent" />}
                     <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">
                       {suggestion.suggestionType === 'platform' ? 'Herramienta Recomendada' : `Proceso de ${suggestion.category}`}
                     </p>
                   </div>
                   
                   <h3 className="text-xl font-bold text-white mb-2">{suggestion.name}</h3>
                   <p className="text-xs text-white/80 leading-relaxed mb-4">{suggestion.description}</p>
                   
                   <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2 text-[10px]">
                         <Users className="h-3 w-3 text-accent shrink-0 mt-0.5" />
                         <span className="text-white/60">{suggestion.roleRelevance}</span>
                      </div>
                   </div>

                   {suggestion.url.startsWith('/') ? (
                     <Link 
                       href={suggestion.url} 
                       onClick={() => setSuggestion(null)}
                       className="flex items-center justify-between p-3 bg-accent text-primary rounded-xl font-bold text-xs hover:scale-[1.02] transition-transform"
                     >
                        <span>{suggestion.suggestionType === 'platform' ? 'Ir a la herramienta' : 'Ver Estructura del Proceso'}</span>
                        <ArrowRight className="h-4 w-4" />
                     </Link>
                   ) : (
                     <a href={suggestion.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-accent text-primary rounded-xl font-bold text-xs hover:scale-[1.02] transition-transform">
                        <span>Acceder plataforma</span>
                        <ArrowRight className="h-4 w-4" />
                     </a>
                   )}
                </div>
                <button 
                  onClick={() => setSuggestion(null)}
                  className="text-xs text-white/40 hover:text-white transition-colors w-full text-center"
                >
                  Hacer otra consulta
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}