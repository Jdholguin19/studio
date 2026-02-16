"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PLATFORMS } from '@/lib/constants';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Search, Sparkles, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Home() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = React.useState('');

  if (!user) {
    return <LoginPage />;
  }

  const filteredPlatforms = PLATFORMS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
            
            {/* Immersive Hero Section */}
            <section className="relative rounded-[3rem] bg-primary p-12 overflow-hidden shadow-2xl shadow-primary/20">
              {/* Background Accents */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -mr-64 -mt-64 blur-3xl animate-pulse" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full -ml-48 -mb-48 blur-2xl" />
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="flex-1 text-center lg:text-left space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white backdrop-blur-md">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Ecosistema Digital CostaSol</span>
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-black text-white tracking-tighter leading-tight">
                    Bienvenido a <span className="text-accent">HomiCS</span>
                  </h1>
                  <p className="text-xl text-primary-foreground/70 font-medium max-w-xl">
                    Gestiona cada detalle de tu operación desde un solo lugar. 
                    Potencia tu productividad con herramientas inteligentes.
                  </p>
                  
                  <div className="flex items-center gap-6 justify-center lg:justify-start pt-4">
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-white">{PLATFORMS.length}</span>
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Plataformas</span>
                    </div>
                    <div className="w-px h-10 bg-white/10" />
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-white">9</span>
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Procesos</span>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-md relative group">
                   <div className="absolute inset-0 bg-accent/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all duration-500" />
                   <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-accent rounded-2xl text-primary">
                           <Search className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-black text-white tracking-tight">Acceso Rápido</h3>
                      </div>
                      <Input 
                        placeholder="Busca una herramienta..." 
                        className="h-14 bg-white border-none focus:ring-accent rounded-2xl text-primary font-bold placeholder:text-primary/30"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                   </div>
                </div>
              </div>
            </section>

            {/* AI Assistant Module */}
            <section className="animate-fade-in animation-delay-300">
               <PlatformSuggester />
            </section>

            {/* Platform Grid Section */}
            <section className="space-y-8">
              <div className="flex items-center justify-between px-2">
                <div className="space-y-1">
                  <h2 className="text-3xl font-black text-primary tracking-tighter">Tu Panel Digital</h2>
                  <p className="text-sm font-bold text-primary/40 uppercase tracking-widest">Plataformas Desarrolladas por CostaSol e Integraciones</p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                   <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-[10px] font-bold text-primary/60 uppercase">Propio</span>
                   </div>
                   <div className="flex items-center gap-1 ml-4">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                      <span className="text-[10px] font-bold text-primary/60 uppercase">Externo</span>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredPlatforms.map((platform) => (
                  <PlatformCard key={platform.id} platform={platform} />
                ))}
              </div>
              
              {filteredPlatforms.length === 0 && (
                <div className="text-center py-32 bg-white/50 border-2 border-dashed border-primary/5 rounded-[3rem]">
                  <Search className="h-16 w-16 text-primary/10 mx-auto mb-4" />
                  <p className="text-xl font-bold text-primary/40">No encontramos lo que buscas.</p>
                  <p className="text-sm text-primary/20">Intenta con otros términos o consulta al asistente AI.</p>
                </div>
              )}
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}
