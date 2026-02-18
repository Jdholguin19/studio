"use client"

import React, { useState, useMemo } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { cn } from '@/lib/utils';

export default function AdminPage() {
  const { user } = useAuth();
  const { platforms, processes, documents } = useData();
  
  // --- BI STATE & FILTERS ---
  const [activeTab, setActiveTab] = useState('uso');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProcess, setSelectedProcess] = useState<string | null>(null);

  if (!user || user.role !== 'Administrador') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Icons.ShieldAlert className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold">Acceso Denegado</h1>
          <p className="text-muted-foreground">Esta sección es de uso exclusivo para Alta Dirección.</p>
        </div>
      </div>
    );
  }

  // --- MOCK DATA SIMULATION (BI READY) ---
  const PLATFORM_USAGE = platforms.map(p => ({
    name: p.name,
    category: p.category,
    value: Math.floor(Math.random() * 800) + 200,
    growth: (Math.random() * 15).toFixed(1),
    users: Math.floor(Math.random() * 45) + 5
  })).sort((a, b) => b.value - a.value);

  const AI_ASSISTANT_STATS = [
    { name: 'Redirección Exitosa', value: 78, color: '#AEB8A9' },
    { name: 'Búsqueda de Docs', value: 45, color: '#132F4C' },
    { name: 'Onboarding', value: 22, color: '#D8CFC0' },
    { name: 'Fricción Reportada', value: 8, color: '#B97A7E' },
  ];

  const DOC_MATURITY_DATA = processes.map(p => ({
    name: p.name,
    category: p.typeId,
    docs: documents.filter(d => d.processId === p.id).length,
    coverage: Math.floor(Math.random() * 40) + 60 // Simulated % coverage
  }));

  const USAGE_TIMELINE = Array.from({ length: 12 }, (_, i) => ({
    month: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'][i],
    acceso: Math.floor(Math.random() * 2000) + 1000,
    consultasIA: Math.floor(Math.random() * 500) + 200
  }));

  // --- FILTERED DATA LOGIC ---
  const filteredPlatformData = useMemo(() => {
    if (!selectedCategory) return PLATFORM_USAGE;
    return PLATFORM_USAGE.filter(p => p.category === selectedCategory);
  }, [selectedCategory, PLATFORM_USAGE]);

  const stats = {
    totalActiveDocs: documents.filter(d => d.status === 'Vigente').length,
    avgAdoption: '84%',
    aiSuccessRate: '92%',
    docGrowth: '+12%'
  };

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
            
            {/* Executive Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1.5 w-6 bg-accent rounded-full" />
                  <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.3em]">Business Intelligence</p>
                </div>
                <h1 className="text-3xl font-black text-primary tracking-tighter">Tablero de Gestión Estratégica</h1>
                <p className="text-sm text-primary/50 font-medium">Análisis de Madurez Digital y Adopción Corporativa</p>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-primary/5">
                  <Icons.Calendar className="h-4 w-4 text-primary/40" />
                  <span className="text-xs font-bold text-primary">Últimos 30 días</span>
                  <Icons.ChevronDown className="h-3 w-3 text-primary/20" />
                </div>
              </div>
            </div>

            {/* Top KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard title="Acervo Normativo" value={stats.totalActiveDocs} sub="Documentos Vigentes" icon={Icons.FileText} trend="+5.2%" />
              <KPICard title="Adopción Digital" value={stats.avgAdoption} sub="Uso de Ecosistema" icon={Icons.Zap} trend="+3.1%" />
              <KPICard title="Efectividad Guía" value={stats.aiSuccessRate} sub="Resolución Asistente" icon={Icons.Sparkles} trend="+1.5%" />
              <KPICard title="Crecimiento" value={stats.docGrowth} sub="Último Trimestre" icon={Icons.TrendingUp} trend="+12%" />
            </div>

            <Tabs defaultValue="uso" className="space-y-6">
              <TabsList className="bg-white p-1 rounded-2xl shadow-sm border border-primary/5">
                <TabsTrigger value="uso" className="rounded-xl px-6 font-bold text-xs">Uso de Ecosistema</TabsTrigger>
                <TabsTrigger value="normativo" className="rounded-xl px-6 font-bold text-xs">Madurez Normativa</TabsTrigger>
                <TabsTrigger value="asistente" className="rounded-xl px-6 font-bold text-xs">Desempeño IA</TabsTrigger>
              </TabsList>

              {/* TAB: ECOSISTEMA */}
              <TabsContent value="uso" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-sm bg-white p-8">
                    <div className="flex justify-between items-center mb-8">
                       <h3 className="text-lg font-black text-primary">Interacción por Plataforma</h3>
                       <div className="flex gap-2">
                         {['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS'].map(cat => (
                           <button 
                            key={cat} 
                            onClick={() => setSelectedCategory(cat === 'TODOS' ? null : cat)}
                            className={cn(
                              "text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full transition-all",
                              (cat === 'TODOS' && !selectedCategory) || selectedCategory === cat 
                                ? "bg-primary text-white" 
                                : "bg-primary/5 text-primary/40 hover:bg-primary/10"
                            )}
                           >
                             {cat}
                           </button>
                         ))}
                       </div>
                    </div>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={filteredPlatformData} onClick={(data) => data && setSelectedCategory(data.activePayload?.[0].payload.category)}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
                          <YAxis axisLine={false} tickLine={false} fontSize={10} />
                          <Tooltip 
                            contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}} 
                            cursor={{fill: '#F3F4F6'}}
                          />
                          <Bar dataKey="value" fill="#132F4C" radius={[6, 6, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  <Card className="rounded-[2.5rem] border-none shadow-sm bg-primary text-white p-8 overflow-hidden relative">
                    <div className="relative z-10 space-y-8">
                       <h3 className="text-lg font-black tracking-tight">Top Desempeño</h3>
                       <div className="space-y-6">
                         {PLATFORM_USAGE.slice(0, 4).map((p, i) => (
                           <div key={p.name} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-xl font-black text-accent opacity-50">0{i+1}</span>
                                <div>
                                  <p className="text-xs font-bold leading-none">{p.name}</p>
                                  <p className="text-[9px] text-white/40 uppercase font-black">{p.category}</p>
                                </div>
                              </div>
                              <span className="text-xs font-black">+{p.growth}%</span>
                           </div>
                         ))}
                       </div>
                       <div className="pt-8 border-t border-white/10">
                         <p className="text-[10px] font-black uppercase tracking-widest text-accent">Tendencia Mensual</p>
                         <div className="h-20 mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={USAGE_TIMELINE.slice(-6)}>
                                <Area type="monotone" dataKey="acceso" stroke="#AEB8A9" fill="#AEB8A9" fillOpacity={0.2} />
                              </AreaChart>
                            </ResponsiveContainer>
                         </div>
                       </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* TAB: NORMATIVO */}
              <TabsContent value="normativo" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8">
                     <h3 className="text-lg font-black text-primary mb-8">Acervo por Proceso</h3>
                     <div className="h-80">
                       <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={DOC_MATURITY_DATA} layout="vertical">
                           <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.05} />
                           <XAxis type="number" hide />
                           <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={10} width={120} />
                           <Tooltip contentStyle={{borderRadius: '12px'}} />
                           <Bar dataKey="docs" fill="#132F4C" radius={[0, 4, 4, 0]} />
                         </BarChart>
                       </ResponsiveContainer>
                     </div>
                  </Card>

                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8">
                     <h3 className="text-lg font-black text-primary mb-8">Madurez de Cobertura Normativa</h3>
                     <div className="h-80">
                       <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={DOC_MATURITY_DATA}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                           <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={9} />
                           <YAxis axisLine={false} tickLine={false} fontSize={10} domain={[0, 100]} />
                           <Tooltip contentStyle={{borderRadius: '12px'}} />
                           <Line type="monotone" dataKey="coverage" name="Cobertura %" stroke="#AEB8A9" strokeWidth={3} dot={{r: 6, fill: '#AEB8A9'}} />
                         </LineChart>
                       </ResponsiveContainer>
                     </div>
                  </Card>
                </div>
              </TabsContent>

              {/* TAB: ASISTENTE */}
              <TabsContent value="asistente" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8 lg:col-span-1">
                     <h3 className="text-lg font-black text-primary mb-8">Naturaleza de Consultas</h3>
                     <div className="h-64">
                       <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                           <Pie data={AI_ASSISTANT_STATS} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value">
                             {AI_ASSISTANT_STATS.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                           </Pie>
                           <Tooltip contentStyle={{borderRadius: '12px'}} />
                         </PieChart>
                       </ResponsiveContainer>
                     </div>
                     <div className="space-y-3 mt-6">
                        {AI_ASSISTANT_STATS.map(stat => (
                          <div key={stat.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: stat.color}} />
                              <span className="text-[10px] font-bold text-primary/60">{stat.name}</span>
                            </div>
                            <span className="text-xs font-black">{stat.value}%</span>
                          </div>
                        ))}
                     </div>
                  </Card>

                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8 lg:col-span-2">
                    <h3 className="text-lg font-black text-primary mb-8">Histórico de Interacción IA vs Accesos</h3>
                    <div className="h-80">
                       <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={USAGE_TIMELINE}>
                           <defs>
                             <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#132F4C" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#132F4C" stopOpacity={0}/>
                             </linearGradient>
                             <linearGradient id="colorIA" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#AEB8A9" stopOpacity={0.1}/>
                               <stop offset="95%" stopColor="#AEB8A9" stopOpacity={0}/>
                             </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                           <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={10} />
                           <Tooltip contentStyle={{borderRadius: '12px'}} />
                           <Area type="monotone" dataKey="acceso" name="Accesos Totales" stroke="#132F4C" fillOpacity={1} fill="url(#colorAcc)" />
                           <Area type="monotone" dataKey="consultasIA" name="Consultas Guía" stroke="#AEB8A9" fillOpacity={1} fill="url(#colorIA)" />
                           <Legend verticalAlign="top" align="right" iconType="circle" />
                         </AreaChart>
                       </ResponsiveContainer>
                    </div>
                  </Card>
                </div>
              </TabsContent>

            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}

function KPICard({ title, value, sub, icon: Icon, trend }: any) {
  return (
    <Card className="rounded-[2.5rem] bg-white border border-primary/5 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-primary/5 rounded-2xl text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-black text-accent uppercase tracking-widest">{trend}</span>
      </div>
      <div className="space-y-1">
        <p className="text-[10px] font-black uppercase tracking-widest text-primary/30">{title}</p>
        <h4 className="text-3xl font-black text-primary tracking-tighter">{value}</h4>
        <p className="text-[9px] font-bold text-primary/40 uppercase">{sub}</p>
      </div>
    </Card>
  );
}
