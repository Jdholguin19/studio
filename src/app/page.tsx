"use client"

import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Sparkles, Plus, Edit2, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function Home() {
  const { user } = useAuth();
  const { platforms, setPlatforms, settings, setSettings } = useData();
  const [activeFilter, setActiveFilter] = useState('TODOS');
  
  // States for Admin Modals
  const [isPlatformModalOpen, setIsPlatformModalOpen] = useState(false);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<any>(null);

  if (!user) {
    return <LoginPage />;
  }

  const isAdmin = user.role === 'Administrador';
  const categories = ['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS', 'SOPORTE'];

  const filteredPlatforms = platforms.filter(p => {
    if (p.hidden && !isAdmin) return false;
    const matchesFilter = activeFilter === 'TODOS' || p.category.toUpperCase() === activeFilter;
    return matchesFilter;
  });

  const handleSavePlatform = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const platformData = {
      id: editingPlatform?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      url: formData.get('url') as string,
      description: formData.get('description') as string,
      category: formData.get('category') as any,
      icon: formData.get('icon') as string || 'Layers',
      isExternal: formData.get('isExternal') === 'on'
    };

    if (editingPlatform) {
      setPlatforms(prev => prev.map(p => p.id === editingPlatform.id ? platformData : p));
      toast({ title: "Plataforma actualizada" });
    } else {
      setPlatforms(prev => [...prev, platformData]);
      toast({ title: "Plataforma creada" });
    }
    setIsPlatformModalOpen(false);
    setEditingPlatform(null);
  };

  const handleSaveBanner = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSettings(prev => ({
      ...prev,
      welcomeTitle: formData.get('title') as string,
      welcomeSubtitle: formData.get('subtitle') as string,
      welcomeImage: formData.get('image') as string
    }));
    setIsBannerModalOpen(false);
    toast({ title: "Banner actualizado" });
  };

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          <div className="max-w-[1600px] mx-auto w-full p-4 md:p-6 space-y-6 flex-1 flex flex-col">
            
            {/* Banner Estilo Portada */}
            <section className="relative rounded-[2.5rem] overflow-hidden shadow-xl min-h-[220px] md:min-h-[260px] flex items-center shrink-0 group">
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105"
                style={{ 
                  backgroundImage: `url('${settings.welcomeImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent" />
                <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]" />
              </div>
              
              <div className="relative z-10 px-10 md:px-16 w-full py-8 flex justify-between items-center">
                <div className="flex flex-col space-y-3">
                  <div className="inline-flex items-center gap-2 w-fit px-4 py-1.5 bg-white/10 rounded-full text-white backdrop-blur-md border border-white/10">
                    <Sparkles className="h-3 w-3 text-accent" />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em]">CostaSol Digital Core</span>
                  </div>
                  <div className="space-y-1">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight">
                      {settings.welcomeTitle}
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 font-medium max-w-xl">
                      {settings.welcomeSubtitle}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <Dialog open={isBannerModalOpen} onOpenChange={setIsBannerModalOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-2xl gap-2">
                        <Edit2 className="h-4 w-4" /> Editar Portada
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-black text-primary">Editar Portada</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSaveBanner} className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Título</Label>
                          <Input name="title" defaultValue={settings.welcomeTitle} className="rounded-xl border-primary/10" required />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Subtítulo</Label>
                          <Input name="subtitle" defaultValue={settings.welcomeSubtitle} className="rounded-xl border-primary/10" required />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">URL de Imagen</Label>
                          <Input name="image" defaultValue={settings.welcomeImage} className="rounded-xl border-primary/10" required />
                        </div>
                        <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold mt-4">Guardar Cambios</Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            </section>

            {/* Platform Grid Section */}
            <section className="flex-1 flex flex-col min-h-0 space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-primary tracking-tighter">Ecosistema Corporativo</h2>
                  <p className="text-[10px] font-black text-primary/30 uppercase tracking-[0.3em]">Herramientas y plataformas oficiales</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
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

                  {isAdmin && (
                    <Dialog open={isPlatformModalOpen} onOpenChange={(open) => {
                      setIsPlatformModalOpen(open);
                      if (!open) {
                        setEditingPlatform(null);
                      }
                    }}>
                      <DialogTrigger asChild>
                        <Button className="bg-accent text-primary hover:bg-accent/90 rounded-full h-10 w-10 p-0 shadow-lg shadow-accent/20">
                          <Plus className="h-5 w-5" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-lg">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black text-primary">
                            {editingPlatform ? 'Editar Plataforma' : 'Nueva Plataforma'}
                          </DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSavePlatform} className="space-y-4 pt-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest">Nombre</Label>
                              <Input name="name" defaultValue={editingPlatform?.name} className="rounded-xl" required />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest">Categoría</Label>
                              <Select name="category" defaultValue={editingPlatform?.category || 'operaciones'}>
                                <SelectTrigger className="rounded-xl">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                  <SelectItem value="ventas">Ventas</SelectItem>
                                  <SelectItem value="operaciones">Operaciones</SelectItem>
                                  <SelectItem value="recursos">Recursos</SelectItem>
                                  <SelectItem value="soporte">Soporte</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest">URL</Label>
                            <Input name="url" defaultValue={editingPlatform?.url} className="rounded-xl" required />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest">Descripción</Label>
                            <Textarea name="description" defaultValue={editingPlatform?.description} className="rounded-xl min-h-[80px]" required />
                          </div>
                          <div className="flex items-center gap-4 py-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" name="isExternal" defaultChecked={editingPlatform?.isExternal} className="rounded border-primary/20 text-primary focus:ring-primary" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Plataforma Externa</span>
                            </label>
                          </div>
                          <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold">Guardar Plataforma</Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide pb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                  {filteredPlatforms.map((platform) => (
                    <div key={platform.id} className="relative group/card">
                      <PlatformCard platform={platform} />
                      {isAdmin && (
                        <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity">
                          <button 
                            onClick={() => {
                              setEditingPlatform(platform);
                              setIsPlatformModalOpen(true);
                            }}
                            className="bg-white/90 backdrop-blur-md p-2 rounded-xl text-primary hover:bg-accent transition-colors shadow-xl"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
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
