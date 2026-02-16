
"use client"

import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PLATFORMS } from '@/lib/constants';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('TODOS');

  if (!user) {
    return <LoginPage />;
  }

  const categories = ['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS', 'SOPORTE'];
  const teamImage = PlaceHolderImages.find(img => img.id === 'team-background')?.imageUrl || '';

  const filteredPlatforms = PLATFORMS.filter(p => {
    const matchesFilter = activeFilter === 'TODOS' || p.category.toUpperCase() === activeFilter;
    return matchesFilter;
  });

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          <div className="max-w-[1600px] mx-auto w-full p-4 md:p-6 space-y-6 flex-1 flex flex-col">
            
            {/* Banner Estilo Portada (Reducido en altura) */}
            <section className="relative rounded-[2.5rem] overflow-hidden shadow-xl min-h-[220px] md:min-h-[260px] flex items-center shrink-0">
              <div 
                className="absolute inset-0 z-0"
                style={{ 
                  backgroundImage: `url('${teamImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent" />
                <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]" />
              </div>
              
              <div className="relative z-10 px-10 md:px-16 w-full py-8">
                <div className="flex flex-col space-y-3">
                  <div className="inline-flex items-center gap-2 w-fit px-4 py-1.5 bg-white/10 rounded-full text-white backdrop-blur-md border border-white/10">
                    <Sparkles className="h-3 w-3 text-accent" />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em]">CostaSol Digital Core</span>
                  </div>
                  <div className="space-y-1">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight">
                      Homi<span className="text-accent">CS</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 font-medium max-w-xl">
                      Ecosistema inteligente de CostaSol.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Platform Grid Section (Optimizado para evitar scroll) */}
            <section className="flex-1 flex flex-col min-h-0 space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-primary tracking-tighter">Ecosistema Corporativo</h2>
                  <p className="text-[10px] font-black text-primary/30 uppercase tracking-[0.3em]">Herramientas y plataformas oficiales</p>
                </div>
                
                {/* Category Filters */}
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={cn(
                        "px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all",
                        activeFilter === cat 
                          ? "bg-primary text-white shadow-md shadow-primary/20" 
                          : "bg-white text-primary/40 hover:text-primary hover:bg-white border border-primary/5"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide pb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                  {filteredPlatforms.map((platform) => (
                    <PlatformCard key={platform.id} platform={platform} />
                  ))}
                </div>
                
                {filteredPlatforms.length === 0 && (
                  <div className="text-center py-20 bg-white/50 border-2 border-dashed border-primary/5 rounded-[3rem]">
                    <p className="text-xl font-black text-primary/20">Sin resultados</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>
        
        {/* Guía HomiCS (Asistente Centralizado) */}
        <PlatformSuggester />
      </div>
    </div>
  );
}
