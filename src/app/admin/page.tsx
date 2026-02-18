"use client"

import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

export default function AdminPage() {
  const { user } = useAuth();
  const { platforms, processes, documents } = useData();
  const [activeTab, setActiveTab] = useState('ecosistema');

  if (!user || user.role !== 'Administrador') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Icons.ShieldAlert className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold">Acceso Denegado</h1>
        </div>
      </div>
    );
  }

  // --- MOCK ANALYTICS DATA ---
  const platformUsageData = platforms.map(p => ({
    name: p.name,
    sessions: Math.floor(Math.random() * 500) + 100,
    activeUsers: Math.floor(Math.random() * 50) + 10
  })).sort((a, b) => b.sessions - a.sessions);

  const usageTimeline = Array.from({ length: 7 }, (_, i) => ({
    day: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'][i],
    acceso: Math.floor(Math.random() * 1000) + 200,
  }));

  const aiStats = [
    { name: 'Documentos', value: 45, color: '#132F4C' },
    { name: 'Plataformas', value: 35, color: '#AEB8A9' },
    { name: 'Otros', value: 20, color: '#B97A7E' },
  ];

  const docStatsData = processes.map(p => ({
    name: p.name,
    docs: documents.filter(d => d.processId === p.id).length,
    obsoletos: documents.filter(d => d.processId === p.id && d.status === 'Obsoleto').length
  }));

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
            
            <div className="space-y-1">
              <h1 className="text-3xl font-black text-primary tracking-tighter">Métricas de Adopción Digital</h1>
              <p className="text-xs font-black text-primary/30 uppercase tracking-[0.3em]">Tablero Estratégico para Toma de Decisiones</p>
            </div>

            <Tabs defaultValue="ecosistema" onValueChange={setActiveTab} className="space-y-8">
              <TabsList className="bg-white p-1 rounded-2xl shadow-sm border border-primary/5">
                <TabsTrigger value="ecosistema" className="rounded-xl px-6 font-bold text-xs">Ecosistema</TabsTrigger>
                <TabsTrigger value="ai" className="rounded-xl px-6 font-bold text-xs">Asistente IA</TabsTrigger>
                <TabsTrigger value="biblioteca" className="rounded-xl px-6 font-bold text-xs">Documentación</TabsTrigger>
              </TabsList>

              {/* TABS: ECOSISTEMA */}
              <TabsContent value="ecosistema" className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-primary/40">Uso por Plataforma</CardTitle>
                    </CardHeader>
                    <CardContent className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={platformUsageData.slice(0, 5)} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={10} width={80} />
                          <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px'}} />
                          <Bar dataKey="sessions" fill="#132F4C" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-primary/40">Tráfico Semanal</CardTitle>
                    </CardHeader>
                    <CardContent className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={usageTimeline}>
                          <Area type="monotone" dataKey="acceso" stroke="#AEB8A9" fill="#AEB8A9" fillOpacity={0.1} />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={10} />
                          <Tooltip contentStyle={{borderRadius: '12px'}} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[2.5rem] bg-primary text-white p-8 flex flex-col justify-between">
                    <Icons.TrendingUp className="h-10 w-10 text-accent mb-4" />
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/50">Tasa de Adopción</p>
                      <h3 className="text-4xl font-black tracking-tighter">84.2%</h3>
                    </div>
                    <p className="text-[10px] font-bold text-accent mt-4 uppercase">↑ 5% vs mes anterior</p>
                  </Card>
                </div>
              </TabsContent>

              {/* TABS: ASISTENTE IA */}
              <TabsContent value="ai" className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="rounded-[3rem] p-8 border-none shadow-sm bg-white">
                    <div className="flex justify-between items-start mb-8">
                       <h3 className="text-lg font-black text-primary tracking-tight">Temas de Consulta Guía HomiCS</h3>
                       <Icons.Sparkles className="h-6 w-6 text-accent" />
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-10">
                      <div className="w-48 h-48">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={aiStats} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                              {aiStats.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Tooltip contentStyle={{borderRadius: '12px'}} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-4 flex-1">
                        {aiStats.map(stat => (
                          <div key={stat.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{backgroundColor: stat.color}} />
                              <span className="text-[11px] font-bold text-primary/60">{stat.name}</span>
                            </div>
                            <span className="text-xs font-black">{stat.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="rounded-[3rem] p-8 bg-[#AEB8A9]/10 border-none">
                    <h3 className="text-lg font-black text-primary tracking-tight mb-6">Eficiencia de Redirección</h3>
                    <div className="space-y-8">
                       <div className="space-y-2">
                         <div className="flex justify-between text-[10px] font-black uppercase">
                           <span>Ahorro de Tiempo Estimado</span>
                           <span className="text-primary">124 Horas/Mes</span>
                         </div>
                         <div className="h-3 bg-white rounded-full overflow-hidden">
                           <div className="h-full bg-primary rounded-full w-[78%]" />
                         </div>
                       </div>
                       <div className="space-y-2">
                         <div className="flex justify-between text-[10px] font-black uppercase">
                           <span>Resolución de Dudas</span>
                           <span className="text-primary">92% Éxito</span>
                         </div>
                         <div className="h-3 bg-white rounded-full overflow-hidden">
                           <div className="h-full bg-accent rounded-full w-[92%]" />
                         </div>
                       </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* TABS: BIBLIOTECA */}
              <TabsContent value="biblioteca" className="space-y-6 animate-fade-in">
                <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8">
                  <div className="flex justify-between items-end mb-10">
                    <div className="space-y-1">
                       <h3 className="text-xl font-black text-primary">Estado de Vigencia Documental</h3>
                       <p className="text-[10px] font-black text-primary/30 uppercase">Acervo por Proceso</p>
                    </div>
                    <div className="flex gap-2">
                       <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-xl border border-primary/5">
                          <Icons.FileCheck className="h-4 w-4 text-accent" />
                          <span className="text-[10px] font-black text-primary uppercase">{documents.length} Vigentes</span>
                       </div>
                    </div>
                  </div>
                  
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={docStatsData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                        <YAxis axisLine={false} tickLine={false} fontSize={10} />
                        <Tooltip contentStyle={{borderRadius: '12px'}} />
                        <Bar dataKey="docs" name="Vigentes" fill="#132F4C" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="obsoletos" name="Obsoletos" fill="#B97A7E" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </TabsContent>

            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
