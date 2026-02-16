"use client"

import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PLATFORMS } from '@/lib/constants';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Search, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('TODOS');

  if (!user) {
    return <LoginPage />;
  }

  const categories = ['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS', 'SOPORTE'];
  const teamImage = PlaceHolderImages.find(img => img.id === 'team-background')?.imageUrl || '';

  const filteredPlatforms = PLATFORMS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'TODOS' || p.category.toUpperCase() === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
            
            {/* Immersive Hero Section with New Team Background */}
            <section className="relative rounded-[3.5rem] p-12 md:p-20 overflow-hidden shadow-2xl min-h-[550px] flex items-center">
              {/* Team Background with Refined Premium Overlay */}
              <div 
                className="absolute inset-0 z-0 scale-105"
                style={{ 
                  backgroundImage: `url('${teamImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                }}
                data-ai-hint="company team"
              >
                {/* Multi-layered overlay for perfect legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent" />
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px]" />
              </div>
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
                <div className="flex-1 text-center lg:text-left space-y-8">
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-full text-white backdrop-blur-md border border-white/10">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">CostaSol Digital Core</span>
                  </div>
                  <div className="space-y-4">
                    <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] drop-shadow-sm">
                      Homi<span className="text-accent">CS</span>
                    </h1>
                    <p className="text-2xl text-white/90 font-medium max-w-xl leading-relaxed drop-shadow-sm">
                      Potenciando el talento de CostaSol a través de la innovación inteligente.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-8 justify-center lg:justify-start pt-6">
                    <div className="flex flex-col">
                      <span className="text-4xl font-black text-white">{PLATFORMS.length}</span>
                      <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">Herramientas</span>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="flex flex-col">
                      <span className="text-4xl font-black text-white">20</span>
                      <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">Procesos</span>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-md">
                   <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 p-10 rounded-[3rem] shadow-2xl space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-accent rounded-2xl text-primary shadow-xl">
                           <Search className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-black text-white tracking-tight">Acceso Directo</h3>
                      </div>
                      <Input 
                        placeholder="Busca por nombre o tarea..." 
                        className="h-16 bg-white border-none focus:ring-accent rounded-2xl text-primary font-bold placeholder:text-primary/30 shadow-inner"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                   </div>
                </div>
              </div>
            </section>

            {/* Platform Grid with Filtering */}
            <section className="space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-primary tracking-tighter">Tu Ecosistema</h2>
                  <p className="text-xs font-black text-primary/30 uppercase tracking-[0.3em]">Navega por las herramientas corporativas</p>
                </div>
                
                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={cn(
                        "px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                        activeFilter === cat 
                          ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105" 
                          : "bg-white text-primary/40 hover:text-primary hover:bg-white border border-primary/5"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredPlatforms.map((platform) => (
                  <PlatformCard key={platform.id} platform={platform} />
                ))}
              </div>
              
              {filteredPlatforms.length === 0 && (
                <div className="text-center py-40 bg-white/50 border-2 border-dashed border-primary/5 rounded-[4rem] animate-fade-in">
                  <Search className="h-20 w-20 text-primary/5 mx-auto mb-6" />
                  <p className="text-2xl font-black text-primary/20">Sin coincidencias</p>
                  <p className="text-xs font-bold text-primary/10 uppercase tracking-widest mt-2">Intenta con otros términos de búsqueda</p>
                </div>
              )}
            </section>
          </div>
        </main>
        
        {/* Floating Assistant */}
        <PlatformSuggester />
      </div>
    </div>
  );
}