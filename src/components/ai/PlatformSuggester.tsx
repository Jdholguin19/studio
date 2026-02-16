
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

export function PlatformSuggester() {
  const [task, setTask] = useState('');
  const [suggestion, setSuggestion] = useState<SuggestPlatformForTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const context = pathname.startsWith('/biblioteca') ? 'library' : 'dashboard';

  // Minimize on mobile by default
  useEffect(() => {
    if (isMobile) {
      setIsMinimized(true);
    }
  }, [isMobile]);

  const handleSuggest = async () => {
    if (!task.trim()) return;
    setIsLoading(true);
    setSuggestion(null);
    setError(null);
    try {
      const result = await suggestPlatformForTask({ 
        taskDescription: task,
        context: context as 'dashboard' | 'library'
      });
      setSuggestion(result);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || '';
      if (errorMessage.includes('429') || errorMessage.toLowerCase().includes('quota')) {
        setError('Límite de cuota alcanzado. Intenta de nuevo en 1 min.');
      } else {
        setError('Servicio no disponible temporalmente.');
      }
      
      toast({
        title: "Asistente saturado",
        description: "Límite de consultas temporales alcanzado.",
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
        description: `Has seleccionado: ${match.docName}. Se encuentra en el proceso de ${match.processName}.`,
        possibleMatches: undefined
      });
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
      isMinimized ? "w-64 h-14" : "w-[calc(100%-48px)] md:w-[400px] h-auto max-h-[85vh] md:max-h-[600px] flex flex-col"
    )}>
      <div className="bg-primary shadow-2xl rounded-[2.5rem] overflow-hidden border border-white/10 backdrop-blur-xl flex flex-col">
        {/* Header */}
        <div className="bg-primary/50 p-5 flex items-center justify-between border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent rounded-xl">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-[11px] uppercase tracking-widest leading-none">Guía HomiCS</span>
              <span className="text-accent font-bold text-[9px] uppercase tracking-tighter mt-1">
                {context === 'library' ? 'Buscador Normativo' : 'Asistente de Plataformas'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!isMobile && (
              <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                {isMinimized ? <Maximize2 className="h-4 w-4 text-white/60" /> : <Minimize2 className="h-4 w-4 text-white/60" />}
              </button>
            )}
            <button onClick={() => isMobile ? setIsMinimized(true) : setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
              <X className="h-4 w-4 text-white/60" />
            </button>
          </div>
        </div>

        {/* Content */}
        {!isMinimized && (
          <div className="p-6 space-y-6 overflow-y-auto scrollbar-hide">
            {!suggestion ? (
              <>
                <div className="space-y-4">
                  <p className="text-white/80 text-xs md:text-sm leading-relaxed font-medium">
                    {context === 'library' 
                      ? "¿Qué documento o proceso buscas hoy?"
                      : "Dime qué tarea necesitas realizar y te indicaré la herramienta oficial."}
                  </p>
                  <div className="relative group">
                    <Input 
                      placeholder={context === 'library' ? "Ej: Manual de identidad..." : "Ej: Grabar una reunión..."}
                      className="bg-white/10 border-white/10 text-white placeholder:text-white/30 h-12 md:h-14 rounded-2xl px-5 font-bold focus:ring-accent"
                      value={task}
                      onChange={(e) => {
                        setTask(e.target.value);
                        setError(null);
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && handleSuggest()}
                    />
                    {isLoading && (
                      <div className="absolute right-4 top-3 md:top-4">
                        <Loader2 className="h-5 w-5 md:h-6 md:w-6 text-accent animate-spin" />
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-2xl text-white text-[10px] animate-in fade-in slide-in-from-top-1">
                      <AlertCircle className="h-3 w-3 text-destructive shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <Button 
                    onClick={handleSuggest}
                    disabled={isLoading || !task.trim()}
                    className="w-full bg-accent hover:bg-accent/90 text-primary font-black rounded-2xl h-12 md:h-14 shadow-xl shadow-accent/10 group"
                  >
                    {isLoading ? "Consultando..." : (
                      <span className="flex items-center gap-2">
                        {context === 'library' ? "Buscar" : "Consultar"}
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </Button>
                </div>
              </>
            ) : (
              <div className="animate-fade-in space-y-5 pb-2">
                {suggestion.possibleMatches && suggestion.possibleMatches.length > 1 && (
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] px-2">
                      Coincidencias:
                    </p>
                    <div className="grid gap-2">
                      {suggestion.possibleMatches.map((match, i) => (
                        <button
                          key={i}
                          onClick={() => handleSelectMatch(match)}
                          className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all text-left group"
                        >
                          <div className="flex flex-col gap-1 min-w-0">
                            <span className="text-white text-[11px] font-bold truncate">{match.docName}</span>
                            <span className="text-white/40 text-[8px] uppercase tracking-widest">{match.processName}</span>
                          </div>
                          <CheckCircle2 className="h-3 w-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-white/5 p-6 rounded-[2rem] border border-white/10 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                      {suggestion.suggestionType === 'platform' ? <Layout className="h-10 w-10 text-accent" /> : <Map className="h-10 w-10 text-accent" />}
                   </div>
                   
                   <div className="flex items-center gap-2 mb-3">
                     {suggestion.suggestionType === 'platform' ? <Layout className="h-3 w-3 text-accent" /> : <Map className="h-3 w-3 text-accent" />}
                     <p className="text-[9px] font-black text-accent uppercase tracking-[0.2em]">
                       {suggestion.suggestionType === 'platform' ? 'Herramienta' : `Proceso: ${suggestion.category || 'Corporativo'}`}
                     </p>
                   </div>
                   
                   <h3 className="text-lg font-black text-white mb-2 tracking-tight">{suggestion.name}</h3>
                   <p className="text-[11px] text-white/70 leading-relaxed mb-6 font-medium">{suggestion.description}</p>
                   
                   <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-2 text-[9px]">
                         <Users className="h-3 w-3 text-accent shrink-0 mt-0.5" />
                         <span className="text-white/50 leading-relaxed italic">{suggestion.roleRelevance}</span>
                      </div>
                   </div>

                   {suggestion.url.startsWith('/') ? (
                     <Link 
                       href={suggestion.url} 
                       onClick={() => {
                         setSuggestion(null);
                         if(isMobile) setIsMinimized(true);
                       }}
                       className="flex items-center justify-between p-4 bg-accent text-primary rounded-2xl font-black text-xs hover:scale-[1.02] transition-transform shadow-lg shadow-accent/20"
                     >
                        <span>{context === 'library' ? 'Ver Proceso' : 'Abrir'}</span>
                        <ArrowRight className="h-4 w-4" />
                     </Link>
                   ) : (
                     <a href={suggestion.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-accent text-primary rounded-2xl font-black text-xs hover:scale-[1.02] transition-transform shadow-lg shadow-accent/20">
                        <span>Acceder</span>
                        <ArrowRight className="h-4 w-4" />
                     </a>
                   )}
                </div>

                <button 
                  onClick={() => {
                    setSuggestion(null);
                    setTask('');
                    setError(null);
                  }}
                  className="flex items-center justify-center gap-2 text-[10px] text-white/40 hover:text-white transition-colors w-full p-2 font-bold"
                >
                  <FileSearch className="h-3 w-3" />
                  Nueva búsqueda
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
