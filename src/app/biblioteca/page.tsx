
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
import { 
  ArrowRight, 
  ArrowLeft, 
  ArrowDown, 
  ShieldCheck, 
  Zap, 
  HeartHandshake, 
  Smile,
  UserRound
} from 'lucide-react';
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
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <button 
                  onClick={() => router.back()}
                  className="group flex items-center gap-2 text-primary/40 hover:text-primary transition-colors text-[9px] font-black uppercase tracking-[0.2em]"
                >
                  <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                  Volver
                </button>
                <div className="space-y-0.5">
                  <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-primary">Mapa de Procesos</h1>
                  <p className="text-xs md:text-sm text-primary/50 font-medium">Arquitectura Normativa y Operativa de CostaSol</p>
                </div>
              </div>
            </div>

            {/* PROCESS MAP VISUAL ARCHITECTURE */}
            <div className="relative space-y-10">
              
              {/* 1. PROCESOS DE DIRECCIÓN */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2 bg-[#132F4C] text-white rounded-full flex items-center gap-3 shadow-lg border border-white/10 shrink-0">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Dirección</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {strategicProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
                  ))}
                </div>
              </div>

              {/* 2. PROCESOS DE CADENA DE VALOR (CORE) */}
              <div className="space-y-8 relative">
                <div className="flex flex-col lg:flex-row gap-6 items-stretch">
                   {/* Input Section */}
                   <div className="lg:w-40 bg-primary rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0 border border-white/10">
                      <UserRound className="h-6 w-6 text-accent" />
                      <p className="text-[8px] font-black text-white uppercase tracking-widest leading-tight">
                        Necesidades y Expectativas de Clientes
                      </p>
                   </div>

                   {/* Core Processes Group */}
                   <div className="flex-1 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="px-5 py-2 bg-[#AEB8A9] text-[#132F4C] rounded-full flex items-center gap-3 shadow-lg border border-primary/5 shrink-0">
                          <Zap className="h-4 w-4" />
                          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Cadena de Valor</span>
                        </div>
                        <div className="h-px flex-1 bg-primary/10" />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {operativeProcesses.map((p) => (
                          <ProcessCard key={p.id} process={p} />
                        ))}
                      </div>
                   </div>

                   {/* Output Section */}
                   <div className="lg:w-40 bg-accent rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center gap-4 shadow-xl shrink-0 border border-primary/5">
                      <Smile className="h-6 w-6 text-primary" />
                      <p className="text-[8px] font-black text-primary uppercase tracking-widest leading-tight">
                        Satisfacción de Clientes
                      </p>
                   </div>
                </div>
              </div>

              {/* 3. PROCESOS DE SOPORTE */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2 bg-[#B97A7E] text-white rounded-full flex items-center gap-3 shadow-lg border border-white/10 shrink-0">
                    <HeartHandshake className="h-4 w-4" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Soporte</span>
                  </div>
                  <div className="h-px flex-1 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {supportProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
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

function ProcessCard({ process }: { process: any }) {
  const IconComponent = (Icons as any)[process.icon] || Icons.FileText;
  
  return (
    <Link href={`/biblioteca/${process.id}`} className="group block h-full">
      <Card className="premium-card bg-white border border-primary/5 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-[2rem] overflow-hidden h-full">
        <CardContent className="p-5 flex flex-col h-full">
          <div className="flex flex-row items-center gap-5 flex-1 text-left min-w-0">
            <div 
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md shrink-0"
              style={{ backgroundColor: `${process.color}15`, color: process.color }}
            >
              <IconComponent className="h-6 w-6 md:h-7 md:h-7" />
            </div>
            <div className="space-y-0.5 min-w-0 flex-1">
              <h3 className="text-[11px] md:text-xs font-black text-primary tracking-tight group-hover:text-accent transition-colors leading-tight">
                {process.name}
              </h3>
              <p className="text-[8px] text-muted-foreground/60 font-bold uppercase tracking-widest leading-tight line-clamp-2">
                {process.description}
              </p>
            </div>
          </div>
          <div className="pt-3 flex items-center justify-end gap-1.5 text-primary/10 group-hover:text-primary transition-all duration-300">
            <span className="text-[8px] font-black uppercase tracking-widest">Abrir</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
