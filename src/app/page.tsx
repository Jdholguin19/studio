"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PLATFORMS } from '@/lib/constants';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Search } from 'lucide-react';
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
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-10 animate-fade-in">
            {/* Hero Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-primary">Bienvenido a HomiCS</h1>
                <p className="text-muted-foreground text-lg">Tu ecosistema digital centralizado para Costasol.</p>
              </div>
              
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar plataforma..." 
                  className="pl-10 h-12 bg-white/50 border-primary/10 focus:ring-primary/20 rounded-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* AI Suggester */}
            <PlatformSuggester />

            {/* Platform Grid */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary px-1">Plataformas Internas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPlatforms.map((platform) => (
                  <PlatformCard key={platform.id} platform={platform} />
                ))}
              </div>
              
              {filteredPlatforms.length === 0 && (
                <div className="text-center py-20 border-2 border-dashed border-muted rounded-2xl">
                  <p className="text-muted-foreground">No se encontraron plataformas que coincidan con tu búsqueda.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}