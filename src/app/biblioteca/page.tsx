"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import * as Icons from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Zap, 
  HeartHandshake, 
  Smile,
  UserRound,
  Plus,
  Edit2
} from 'lucide-react';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function BibliotecaPage() {
  const { user } = useAuth();
  const { processes, setProcesses, settings, setSettings } = useData();
  const router = useRouter();

  const [isProcessModalOpen, setIsProcessModalOpen] = useState(false);
  const [editingProcess, setEditingProcess] = useState<any>(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  if (!user) return null;

  const isAdmin = user.role === 'Administrador';

  const strategicProcesses = processes.filter(p => p.typeId === 'estratégico' && (!p.hidden || isAdmin));
  const operativeProcesses = processes.filter(p => p.typeId === 'operativo' && (!p.hidden || isAdmin));
  const supportProcesses = processes.filter(p => p.typeId === 'apoyo' && (!p.hidden || isAdmin));

  const handleSaveProcess = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const processData = {
      id: editingProcess?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      typeId: formData.get('typeId') as string,
      description: formData.get('description') as string,
      icon: formData.get('icon') as string || 'FileText',
      color: formData.get('color') as string || '#132F4C'
    };

    if (editingProcess) {
      setProcesses(prev => prev.map(p => p.id === editingProcess.id ? processData : p));
      toast({ title: "Proceso actualizado" });
    } else {
      setProcesses(prev => [...prev, processData]);
      toast({ title: "Proceso creado" });
    }
    setIsProcessModalOpen(false);
    setEditingProcess(null);
  };

  const handleSaveSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSettings(prev => ({
      ...prev,
      valueChainInput: formData.get('inputLabel') as string,
      valueChainOutput: formData.get('outputLabel') as string
    }));
    setIsSettingsModalOpen(false);
    toast({ title: "Configuración actualizada" });
  };

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-12">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <button 
                  onClick={() => router.back()}
                  className="group flex items-center gap-2 text-primary/40 hover:text-primary transition-colors text-[9px] font-black uppercase tracking-[0.2em]"
                >
                  <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                  Volver
                </button>
                <div className="space-y-0.5">
                  <h1 className="text-3xl font-black tracking-tighter text-primary">Mapa de Procesos</h1>
                  <p className="text-xs text-primary/50 font-medium">Arquitectura de Gestión Documental CostaSol</p>
                </div>
              </div>

              {isAdmin && (
                <div className="flex gap-2">
                  <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="rounded-2xl gap-2 font-bold text-[10px] h-10">
                        <Icons.Settings2 className="h-4 w-4" /> Configurar Cadena
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-black text-primary">Configurar Cadena</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSaveSettings} className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Entrada (Necesidades)</Label>
                          <Input name="inputLabel" defaultValue={settings.valueChainInput} className="rounded-xl" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Salida (Satisfacción)</Label>
                          <Input name="outputLabel" defaultValue={settings.valueChainOutput} className="rounded-xl" />
                        </div>
                        <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold">Guardar Cambios</Button>
                      </form>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={isProcessModalOpen} onOpenChange={(open) => {
                    setIsProcessModalOpen(open);
                    if (!open) setEditingProcess(null);
                  }}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary text-white rounded-2xl gap-2 font-bold text-[10px] h-10 px-5">
                        <Plus className="h-4 w-4" /> Nuevo Proceso
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-black text-primary">
                          {editingProcess ? 'Configurar Proceso' : 'Añadir Proceso'}
                        </DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSaveProcess} className="space-y-4 pt-4">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Nombre del Proceso Institucional</Label>
                            <Input name="name" defaultValue={editingProcess?.name} className="rounded-xl h-12 w-full text-md font-bold" required />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Categoría Estratégica</Label>
                            <Select name="typeId" defaultValue={editingProcess?.typeId || 'operativo'}>
                              <SelectTrigger className="rounded-xl h-12">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-xl">
                                {settings.processCategories.map(cat => (
                                  <SelectItem key={cat.id} value={cat.id}>{cat.name} ({cat.label})</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Descripción Funcional del Proceso</Label>
                          <Textarea name="description" defaultValue={editingProcess?.description} className="rounded-xl min-h-[80px]" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Color Hex</Label>
                            <Input name="color" defaultValue={editingProcess?.color || '#132F4C'} placeholder="#000000" className="rounded-xl" />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Icono Lucide</Label>
                            <Input name="icon" defaultValue={editingProcess?.icon || 'FileText'} placeholder="Target, Zap, etc." className="rounded-xl" />
                          </div>
                        </div>
                        <Button type="submit" className="w-full bg-primary text-white rounded-xl h-12 font-bold">Guardar Proceso</Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>

            {/* MAP VISUAL ARCHITECTURE */}
            <div className="relative space-y-8">
              
              {/* 1. PROCESOS DE DIRECCIÓN */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2 bg-[#132F4C] text-white rounded-full flex items-center gap-3 shadow-lg border border-white/10 shrink-0">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Dirección</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {strategicProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} isAdmin={isAdmin} onEdit={() => {
                      setEditingProcess(p);
                      setIsProcessModalOpen(true);
                    }} />
                  ))}
                </div>
              </div>

              {/* 2. PROCESOS DE CADENA DE VALOR (CORE) */}
              <div className="space-y-6 relative">
                <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                   {/* Input Section */}
                   <div className="lg:w-32 bg-primary rounded-[2.5rem] p-5 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0 border border-white/10">
                      <UserRound className="h-6 w-6 text-accent" />
                      <p className="text-[8px] font-black text-white uppercase tracking-widest leading-tight">
                        {settings.valueChainInput}
                      </p>
                   </div>

                   {/* Core Processes Group */}
                   <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="px-5 py-2 bg-[#AEB8A9] text-[#132F4C] rounded-full flex items-center gap-3 shadow-lg border border-primary/5 shrink-0">
                          <Zap className="h-4 w-4" />
                          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Cadena de Valor</span>
                        </div>
                        <div className="h-px flex-1 bg-primary/10" />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        {operativeProcesses.map((p) => (
                          <ProcessCard key={p.id} process={p} isAdmin={isAdmin} onEdit={() => {
                            setEditingProcess(p);
                            setIsProcessModalOpen(true);
                          }} />
                        ))}
                      </div>
                   </div>

                   {/* Output Section */}
                   <div className="lg:w-32 bg-accent rounded-[2.5rem] p-5 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0 border border-primary/5">
                      <Smile className="h-6 w-6 text-primary" />
                      <p className="text-[8px] font-black text-primary uppercase tracking-widest leading-tight">
                        {settings.valueChainOutput}
                      </p>
                   </div>
                </div>
              </div>

              {/* 3. PROCESOS DE SOPORTE */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2 bg-[#B97A7E] text-white rounded-full flex items-center gap-3 shadow-lg border border-white/10 shrink-0">
                    <HeartHandshake className="h-4 w-4" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Soporte</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-3">
                  {supportProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} isAdmin={isAdmin} onEdit={() => {
                      setEditingProcess(p);
                      setIsProcessModalOpen(true);
                    }} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </main>
        
        <PlatformSuggester />
      </div>
    </div>
  );
}

function ProcessCard({ process, isAdmin, onEdit }: { process: any, isAdmin: boolean, onEdit: () => void }) {
  const IconComponent = (Icons as any)[process.icon] || Icons.FileText;
  
  return (
    <div className="group relative h-full">
      <Link href={`/biblioteca/${process.id}`} className="block h-full">
        <Card className="premium-card bg-white border border-primary/5 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-[2rem] overflow-hidden h-full">
          <CardContent className="p-5 flex flex-col h-full">
            <div className="flex flex-row items-center gap-5 flex-1 text-left min-w-0">
              <div 
                className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md shrink-0"
                style={{ backgroundColor: `${process.color}15`, color: process.color }}
              >
                <IconComponent className="h-6 w-6 md:h-7" />
              </div>
              <div className="space-y-1 min-w-0 flex-1">
                <h3 className="text-[11px] md:text-xs font-black text-primary tracking-tight group-hover:text-accent transition-colors leading-[1.2] uppercase break-words">
                  {process.name}
                </h3>
                <p className="text-[8px] text-muted-foreground/60 font-bold uppercase tracking-widest leading-tight line-clamp-2">
                  {process.description}
                </p>
              </div>
            </div>
            <div className="pt-4 flex items-center justify-end gap-1 text-primary/10 group-hover:text-primary transition-all duration-300">
              <span className="text-[8px] font-black uppercase tracking-widest">Explorar Documentación</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </CardContent>
        </Card>
      </Link>
      
      {isAdmin && (
        <button 
          onClick={(e) => {
            e.preventDefault();
            onEdit();
          }}
          className="absolute top-2 right-2 p-2 bg-primary/95 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-110 z-20"
        >
          <Edit2 className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
