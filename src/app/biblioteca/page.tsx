
"use client"

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PROCESSES } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Sparkles, ArrowRight, ArrowLeft, ArrowDown, ShieldCheck, Zap, HeartHandshake, Package } from 'lucide-react';
import { PlatformSuggester } from '@/components/ai/PlatformSuggester';

export default function BibliotecaPage() {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const strategicProcesses = PROCESSES.filter(p => p.type === 'estratégico');
  const operativeProcesses = PROCESSES.filter(p => p.type === 'operativo');
  const supportProcesses = PROCESSES.filter(p => p.type === 'apoyo');

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-16 animate-fade-in">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-4">
                <button 
                  onClick={() => router.back()}
                  className="group flex items-center gap-2 text-primary/40 hover:text-primary transition-colors text-xs font-black uppercase tracking-[0.2em]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Volver al inicio
                </button>
                <div className="space-y-1">
                  <h1 className="text-6xl font-black tracking-tighter text-primary">Mapa de Procesos</h1>
                  <p className="text-xl text-primary/50 font-medium">Arquitectura Normativa y Operativa de CostaSol</p>
                </div>
              </div>
              <div className="p-8 bg-accent/10 border-2 border-accent/20 rounded-[2.5rem] flex items-center gap-6">
                 <ShieldCheck className="h-10 w-10 text-primary" />
                 <div>
                    <p className="text-xs font-black uppercase tracking-widest text-primary/40">Versión 2024</p>
                    <p className="text-sm font-bold text-primary">Certificado por Calidad</p>
                 </div>
              </div>
            </div>

            {/* PROCESS MAP VISUAL ARCHITECTURE */}
            <div className="relative space-y-24">
              
              {/* 1. PROCESOS DE DIRECCIÓN */}
              <div className="space-y-10">
                <div className="flex items-center gap-4">
                  <div className="px-10 py-4 bg-[#132F4C] text-white rounded-full flex items-center gap-4 shadow-2xl border border-white/10">
                    <ShieldCheck className="h-6 w-6 text-accent" />
                    <span className="text-md font-black uppercase tracking-[0.3em]">Procesos de Dirección</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {strategicProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
                  ))}
                </div>
              </div>

              {/* 2. PROCESOS DE CADENA DE VALOR (CORE) */}
              <div className="space-y-12 relative">
                {/* Visual Flow Indicators */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20">
                   <ArrowDown className="h-10 w-10 animate-bounce" />
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-stretch">
                   {/* Input Section */}
                   <div className="md:w-48 bg-primary rounded-[3rem] p-8 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0">
                      <Icons.UserFocus className="h-8 w-8 text-accent" />
                      <p className="text-[10px] font-black text-white uppercase tracking-widest leading-relaxed">
                        Necesidades y Expectativas de Clientes
                      </p>
                      <ArrowRight className="h-6 w-6 text-accent mt-2 hidden md:block" />
                   </div>

                   {/* Core Processes Group */}
                   <div className="flex-1 space-y-10">
                      <div className="flex items-center gap-4">
                        <div className="px-10 py-4 bg-[#AEB8A9] text-[#132F4C] rounded-full flex items-center gap-4 shadow-2xl border border-primary/5">
                          <Zap className="h-6 w-6" />
                          <span className="text-md font-black uppercase tracking-[0.3em]">Procesos de Cadena de Valor</span>
                        </div>
                        <div className="h-px flex-1 bg-primary/10" />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {operativeProcesses.map((p) => (
                          <ProcessCard key={p.id} process={p} />
                        ))}
                      </div>
                   </div>

                   {/* Output Section */}
                   <div className="md:w-48 bg-accent rounded-[3rem] p-8 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0">
                      <Icons.Smile className="h-8 w-8 text-primary" />
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-relaxed">
                        Satisfacción de Clientes
                      </p>
                      <ArrowLeft className="h-6 w-6 text-primary mt-2 hidden md:block" />
                   </div>
                </div>
              </div>

              {/* 3. PROCESOS DE SOPORTE */}
              <div className="space-y-10">
                <div className="flex items-center gap-4">
                  <div className="px-10 py-4 bg-[#B97A7E] text-white rounded-full flex items-center gap-4 shadow-2xl border border-white/10">
                    <HeartHandshake className="h-6 w-6" />
                    <span className="text-md font-black uppercase tracking-[0.3em]">Procesos de Soporte</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {supportProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
                  ))}
                </div>
              </div>

              {/* PRODUCTOS SECTION */}
              <div className="pt-20 border-t-2 border-dashed border-primary/5">
                <div className="flex items-center gap-4 mb-10">
                   <div className="p-4 bg-primary/5 rounded-2xl">
                      <Package className="h-8 w-8 text-primary" />
                   </div>
                   <h2 className="text-3xl font-black text-primary tracking-tighter uppercase">Nuestros Productos</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {['CASAS', 'DEPARTAMENTOS', 'TERRENOS', 'ESTABLECIMIENTOS COMERCIALES'].map((prod, i) => (
                    <div key={prod} className="bg-white p-8 rounded-[2rem] border border-primary/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group">
                       <div className="w-12 h-12 rounded-xl bg-accent/20 text-primary flex items-center justify-center font-black mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                          0{i+1}
                       </div>
                       <h3 className="text-xl font-black text-primary tracking-tight">{prod}</h3>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </main>
        
        {/* Assistant remains accessible here too */}
        <PlatformSuggester />
      </div>
    </div>
  );
}

function ProcessCard({ process }: { process: any }) {
  const IconComponent = (Icons as any)[process.icon] || Icons.FileText;
  
  return (
    <Link href={`/biblioteca/${process.id}`} className="group block h-full">
      <Card className="premium-card bg-white border border-primary/5 hover:border-primary/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-[2.5rem] overflow-hidden h-full">
        <CardContent className="p-10 flex flex-col h-full">
          <div className="flex flex-col items-center text-center space-y-6 flex-1">
            <div 
              className="w-24 h-24 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rounded-[1.5rem] group-hover:rotate-6 shadow-xl"
              style={{ backgroundColor: `${process.color}15`, color: process.color }}
            >
              <IconComponent className="h-12 w-12" />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-black text-primary tracking-tight group-hover:text-accent transition-colors leading-tight">
                {process.name}
              </h3>
              <p className="text-[10px] text-muted-foreground/60 font-black uppercase tracking-[0.2em] leading-relaxed">
                {process.description}
              </p>
            </div>
          </div>
          <div className="pt-8 flex items-center justify-center gap-2 text-primary/10 group-hover:text-primary transition-all duration-500">
            <span className="text-[10px] font-black uppercase tracking-widest">Documentación</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
