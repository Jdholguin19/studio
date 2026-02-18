"use client"

import React, { useState, useRef } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PlatformCard } from '@/components/home/PlatformCard';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Sparkles, Plus, Edit2, Image as ImageIcon, Upload } from 'lucide-react';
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
  
  const [isPlatformModalOpen, setIsPlatformModalOpen] = useState(false);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<any>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return <LoginPage />;

  const isAdmin = user.role === 'Administrador';

  const filteredPlatforms = platforms.filter(p => {
    if (p.status === 'hidden' && !isAdmin) return false;
    const matchesFilter = activeFilter === 'TODOS' || p.category.toUpperCase() === activeFilter;
    return matchesFilter;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePlatform = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const platformData = {
      id: editingPlatform?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      url: formData.get('url') as string,
      description: formData.get('description') as string,
      aiContext: formData.get('aiContext') as string,
      category: formData.get('category') as string,
      icon: formData.get('icon') as string || 'Layers',
      status: formData.get('status') as any,
      isExternal: formData.get('isExternal') === 'on'
    };

    if (editingPlatform) {
      setPlatforms(prev => prev.map(p => p.id === editingPlatform.id ? platformData : p));
      toast({ title: "Herramienta actualizada" });
    } else {
      setPlatforms(prev => [...prev, platformData]);
      toast({ title: "Herramienta añadida" });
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
      welcomeImage: previewImage || prev.welcomeImage
    }));
    setIsBannerModalOpen(false);
    setPreviewImage(null);
    toast({ title: "Banner actualizado con éxito" });
  };

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto scrollbar-hide flex flex-col">
          <div className="max-w-[1600px] mx-auto w-full p-4 md:p-6 space-y-6 flex-1 flex flex-col">
            
            {/* Banner Estilo Portada */}
            <section className="relative rounded-[2.5rem] overflow-hidden shadow-xl h-[120px] md:h-[150px] flex items-center shrink-0 group">
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105"
                style={{ 
                  backgroundImage: `url('${settings.welcomeImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 40%',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent" />
              </div>
              
              <div className="relative z-10 px-10 md:px-16 w-full flex justify-between items-center">
                <div className="flex flex-col space-y-1">
                  <div className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-white/10 rounded-full text-white backdrop-blur-md border border-white/10">
                    <Sparkles className="h-2.5 w-2.5 text-accent" />
                    <span className="text-[8px] font-black uppercase tracking-[0.3em]">CostaSol Digital</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
                    {settings.welcomeTitle}
                  </h1>
                  <p className="text-xs md:text-sm text-white/80 font-medium">
                    {settings.welcomeSubtitle}
                  </p>
                </div>

                {isAdmin && (
                  <Dialog open={isBannerModalOpen} onOpenChange={setIsBannerModalOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-2xl gap-2 h-9 px-4 text-xs">
                        <Edit2 className="h-3.5 w-3.5" /> Cambiar Portada
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-black text-primary">Configurar Portada Principal</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSaveBanner} className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Título de Bienvenida</Label>
                          <Input name="title" defaultValue={settings.welcomeTitle} className="rounded-xl h-12" required />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Subtítulo Descriptivo</Label>
                          <Input name="subtitle" defaultValue={settings.welcomeSubtitle} className="rounded-xl h-12" required />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Imagen Institucional (Fondo)</Label>
                          <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-primary/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-primary/5 transition-colors"
                          >
                            <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                            {previewImage ? (
                              <div className="relative w-full aspect-video rounded-xl overflow-hidden">
                                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                  <Upload className="h-6 w-6 text-white" />
                                </div>
                              </div>
                            ) : (
                              <>
                                <Upload className="h-6 w-6 text-primary/40" />
                                <span className="text-xs font-bold text-primary/40">Seleccionar archivo del equipo</span>
                              </>
                            )}
                          </div>
                        </div>
                        <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold mt-4">Actualizar Bienvenida</Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            </section>

            {/* Ecosistema Section */}
            <section className="flex-1 flex flex-col min-h-0 space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-primary tracking-tighter">Ecosistema Corporativo</h2>
                  <p className="text-[10px] font-black text-primary/30 uppercase tracking-[0.3em]">Herramientas y Aplicaciones CostaSol</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex flex-wrap gap-1">
                    {settings.platformCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveFilter(cat)}
                        className={cn(
                          "px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all",
                          activeFilter === cat 
                            ? "bg-primary text-white shadow-md shadow-primary/20" 
                            : "bg-white text-primary/40 hover:text-primary border border-primary/5"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {isAdmin && (
                    <Dialog open={isPlatformModalOpen} onOpenChange={(open) => {
                      setIsPlatformModalOpen(open);
                      if (!open) setEditingPlatform(null);
                    }}>
                      <DialogTrigger asChild>
                        <Button className="bg-accent text-primary hover:bg-accent/90 rounded-full h-10 w-10 p-0 shadow-lg">
                          <Plus className="h-5 w-5" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black text-primary">
                            {editingPlatform ? 'Editar Herramienta Digital' : 'Añadir Nueva Herramienta'}
                          </DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSavePlatform} className="space-y-4 pt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Nombre Comercial</Label>
                              <Input name="name" defaultValue={editingPlatform?.name} className="rounded-xl h-12" required />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Categoría Operativa</Label>
                              <Select name="category" defaultValue={editingPlatform?.category || 'OPERACIONES'}>
                                <SelectTrigger className="rounded-xl h-12">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                  {settings.platformCategories.filter(c => c !== 'TODOS').map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Enlace Directo (URL)</Label>
                              <Input name="url" defaultValue={editingPlatform?.url} placeholder="https://..." className="rounded-xl h-12" required />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Estado de Disponibilidad</Label>
                              <Select name="status" defaultValue={editingPlatform?.status || 'active'}>
                                <SelectTrigger className="rounded-xl h-12">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                  <SelectItem value="active">Activa (Totalmente Operativa)</SelectItem>
                                  <SelectItem value="maintenance">En Mantenimiento</SelectItem>
                                  <SelectItem value="unavailable">No disponible temporalmente</SelectItem>
                                  <SelectItem value="hidden">Oculta (Solo Administración)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Descripción para el Colaborador</Label>
                            <Textarea name="description" defaultValue={editingPlatform?.description} className="rounded-xl min-h-[60px]" required />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-primary/60">
                              Contexto Estratégico para IA <Sparkles className="h-3 w-3 text-accent" />
                            </Label>
                            <Textarea name="aiContext" defaultValue={editingPlatform?.aiContext} placeholder="Defina aquí los casos de uso específicos y roles para que la IA recomiende esta herramienta inteligentemente..." className="rounded-xl min-h-[100px] border-accent/20" />
                          </div>

                          <div className="flex items-center gap-4 py-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" name="isExternal" defaultChecked={editingPlatform?.isExternal} className="rounded border-primary/20" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Es Herramienta Externa (Socio Tecnológico)</span>
                            </label>
                          </div>
                          <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold">Guardar Cambios</Button>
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
              </div>
            </section>
          </div>
        </main>
        
        <PlatformSuggester />
      </div>
    </div>
  );
}
