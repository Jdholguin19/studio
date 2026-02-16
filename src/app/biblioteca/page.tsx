"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PROCESSES } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Sparkles, ArrowRight, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export default function BibliotecaPage() {
  const { user } = useAuth();

  if (!user) return null;

  const strategicProcesses = PROCESSES.filter(p => p.type === 'estratégico');
  const operativeProcesses = PROCESSES.filter(p => p.type === 'operativo');
  const supportProcesses = PROCESSES.filter(p => p.type === 'apoyo');

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
            
            {/* Header Section */}
            <div className="relative p-10 bg-primary rounded-[3rem] text-white overflow-hidden shadow-2xl shadow-primary/20">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Icons.LibraryBig className="h-48 w-48 rotate-12" />
              </div>
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <span className="text-accent font-bold text-xs tracking-widest uppercase">Repositorio Corporativo</span>
                </div>
                <h1 className="text-5xl font-black tracking-tighter">Mapa de Procesos</h1>
                <p className="text-primary-foreground/70 text-lg font-medium leading-relaxed">
                  Explora la arquitectura normativa de CostaSol. Una estructura diseñada para la eficiencia, 
                  la calidad y la satisfacción del cliente.
                </p>
              </div>
            </div>

            {/* PROCESS MAP DESIGN */}
            <div className="relative space-y-16 py-10">
              
              {/* Strategic Tier */}
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-20 bg-primary/10" />
                  <div className="px-8 py-3 bg-primary text-white rounded-full flex items-center gap-3 shadow-xl">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                    <span className="text-sm font-black uppercase tracking-[0.2em]">Procesos Estratégicos</span>
                  </div>
                  <div className="h-px w-20 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {strategicProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
                  ))}
                </div>
              </div>

              {/* Value Chain Tier (Operativos) */}
              <div className="space-y-6 relative">
                {/* Connection Lines Concept */}
                <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-5">
                  <div className="w-full h-full border-2 border-dashed border-primary rounded-[4rem]" />
                </div>
                
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-20 bg-accent/20" />
                  <div className="px-8 py-3 bg-accent text-primary rounded-full flex items-center gap-3 shadow-xl">
                    <Zap className="h-5 w-5" />
                    <span className="text-sm font-black uppercase tracking-[0.2em]">Procesos Operativos</span>
                  </div>
                  <div className="h-px w-20 bg-accent/20" />
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
                  <div className="hidden lg:flex flex-col items-center gap-2 text-primary/30">
                    <span className="text-[10px] font-black uppercase vertical-text">Necesidades</span>
                    <ArrowRight className="h-8 w-8" />
                  </div>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    {operativeProcesses.map((p) => (
                      <ProcessCard key={p.id} process={p} />
                    ))}
                  </div>

                  <div className="hidden lg:flex flex-col items-center gap-2 text-primary/30">
                    <span className="text-[10px] font-black uppercase vertical-text">Satisfacción</span>
                    <ArrowRight className="h-8 w-8" />
                  </div>
                </div>
              </div>

              {/* Support Tier */}
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-20 bg-primary/10" />
                  <div className="px-8 py-3 bg-secondary text-primary rounded-full flex items-center gap-3 shadow-xl border border-primary/5">
                    <HeartHandshake className="h-5 w-5" />
                    <span className="text-sm font-black uppercase tracking-[0.2em]">Procesos de Apoyo</span>
                  </div>
                  <div className="h-px w-20 bg-primary/10" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {supportProcesses.map((p) => (
                    <ProcessCard key={p.id} process={p} />
                  ))}
                </div>
              </div>

            </div>

            {/* Quality Commitment */}
            <div className="bg-accent/10 border-2 border-accent/20 rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shrink-0">
                <Icons.BadgeCheck className="h-10 w-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-primary">Garantía de Calidad CostaSol</h3>
                <p className="text-primary/60 font-medium max-w-3xl">
                  Cada documento en esta biblioteca ha sido auditado y aprobado por el Departamento de Procesos. 
                  Asegúrate de consultar siempre la versión vigente para mantener nuestros estándares de excelencia.
                </p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function ProcessCard({ process }: { process: any }) {
  const IconComponent = (Icons as any)[process.icon] || Icons.FileText;
  
  return (
    <Link href={`/biblioteca/${process.id}`} className="group block">
      <Card className="premium-card bg-white border border-primary/5 hover:border-primary/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center space-y-5">
            <div 
              className="w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rounded-2xl group-hover:scale-110 shadow-lg"
              style={{ backgroundColor: `${process.color}15`, color: process.color }}
            >
              <IconComponent className="h-10 w-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-primary group-hover:text-accent transition-colors">
                {process.name}
              </h3>
              <p className="text-xs text-muted-foreground/80 font-bold uppercase tracking-widest">
                {process.description}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2 text-primary/20 group-hover:text-primary group-hover:gap-4 transition-all duration-500">
              <span className="text-[10px] font-black uppercase">Ver Documentación</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
