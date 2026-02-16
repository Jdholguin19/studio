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
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function BibliotecaPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-primary">Biblioteca de Procesos</h1>
              <p className="text-muted-foreground">Estructura normativa y procedimental de Costasol.</p>
            </div>

            {/* Process Map Grid */}
            <div className="bg-white/50 border border-primary/5 rounded-3xl p-8 shadow-inner">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {PROCESSES.map((process, index) => {
                  const IconComponent = (Icons as any)[process.icon] || Icons.FileText;
                  return (
                    <Link key={process.id} href={`/biblioteca/${process.id}`} className="group">
                      <div className="flex flex-col items-center gap-4 text-center">
                        <div 
                          className="w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl relative"
                          style={{ backgroundColor: `${process.color}20`, color: process.color }}
                        >
                          {/* Pulsing effect on hover */}
                          <div className="absolute inset-0 rounded-full animate-ping opacity-0 group-hover:opacity-10" style={{ backgroundColor: process.color }}></div>
                          <IconComponent className="h-10 w-10 relative z-10" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-primary group-hover:text-primary/70">{process.name}</h3>
                          <div className="h-1 w-0 group-hover:w-full bg-primary/20 transition-all duration-300 rounded-full mx-auto mt-1"></div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <Card className="rounded-2xl border-none shadow-sm bg-accent/10">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-accent text-primary rounded-xl">
                    <Icons.ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Garantía de Calidad</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Todos los documentos aquí alojados son versiones oficiales controladas por el Departamento de Procesos.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl border-none shadow-sm bg-destructive/5">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-destructive text-white rounded-xl">
                    <Icons.History className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Documentos Obsoletos</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Si detectas un documento desactualizado, por favor repórtalo inmediatamente a través de TickeCS.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}