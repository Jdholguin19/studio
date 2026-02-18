
"use client"

import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import * as Icons from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { cn } from '@/lib/utils';
import { 
  Tooltip as UITooltip, 
  TooltipProvider, 
  TooltipTrigger,
  TooltipContent
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { platforms, processes, documents } = useData();
  const [mounted, setMounted] = useState(false);
  
  // --- BI STATE & FILTERS ---
  const [dateRange, setDateRange] = useState('30'); // '30', '15', '7', '1'
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [processTypeFilter, setProcessTypeFilter] = useState<string | null>(null);

  // --- CLIENT-ONLY DATA STATE (To avoid hydration mismatch with Math.random) ---
  const [biData, setBiData] = useState<{
    platformUsage: any[],
    timeline: any[],
    docMaturity: any[],
    stats: any
  } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Redirección si el usuario cierra sesión mientras está en esta página
  useEffect(() => {
    if (mounted && !user) {
      router.push('/');
    }
  }, [mounted, user, router]);

  const dateMultiplier = useMemo(() => {
    if (dateRange === '15') return 0.6;
    if (dateRange === '7') return 0.3;
    if (dateRange === '1') return 0.05;
    return 1;
  }, [dateRange]);

  useEffect(() => {
    if (!mounted) return;

    // Generate simulated BI data on client side only
    const pUsage = platforms.map(p => ({
      name: p.name,
      category: p.category,
      value: Math.floor((Math.random() * 800 + 200) * dateMultiplier),
      growth: (Math.random() * 15).toFixed(1),
      users: Math.floor((Math.random() * 45 + 5) * dateMultiplier)
    })).sort((a, b) => b.value - a.value);

    const points = dateRange === '30' ? 12 : dateRange === '15' ? 7 : 4;
    const labels = dateRange === '30' 
      ? ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
      : Array.from({ length: points }, (_, i) => `Día ${i+1}`);

    const tLine = labels.slice(0, points).map(label => ({
      month: label,
      acceso: Math.floor((Math.random() * 2000 + 1000) * (dateMultiplier + 0.5)),
      consultasIA: Math.floor((Math.random() * 500 + 200) * (dateMultiplier + 0.5))
    }));

    const filteredProcesses = !processTypeFilter 
      ? processes 
      : processes.filter(p => p.typeId === processTypeFilter);

    const dMaturity = filteredProcesses.map(p => {
      const processDocs = documents.filter(d => d.processId === p.id);
      return {
        name: p.name,
        category: p.typeId,
        docs: processDocs.length,
        coverage: processDocs.length > 0 ? (processDocs.length >= 3 ? 100 : Math.floor((processDocs.length / 3) * 100)) : 0
      };
    });

    setBiData({
      platformUsage: pUsage,
      timeline: tLine,
      docMaturity: dMaturity,
      stats: {
        totalActiveDocs: documents.filter(d => d.status === 'Vigente').length,
        avgAdoption: '84%',
        aiSuccessRate: '92%',
        docGrowth: '+12%',
        activeUsers: Math.floor(124 * dateMultiplier),
        topPlatform: pUsage[0]?.name || 'N/A'
      }
    });
  }, [mounted, platforms, processes, documents, dateRange, dateMultiplier, processTypeFilter]);

  if (!user || user.role !== 'Administrador') {
    if (mounted && !user) return null; // Esperando la redirección del useEffect

    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Icons.ShieldAlert className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold text-primary">Acceso Denegado</h1>
          <p className="text-muted-foreground font-medium">Esta sección es de uso exclusivo para Alta Dirección.</p>
        </div>
      </div>
    );
  }

  if (!mounted || !biData) return null;

  const AI_ASSISTANT_STATS = [
    { name: 'Redirección Exitosa', value: 78, color: '#AEB8A9' },
    { name: 'Búsqueda de Documentos', value: 45, color: '#132F4C' },
    { name: 'Inducción / Onboarding', value: 22, color: '#D8CFC0' },
    { name: 'Fricción de Navegación', value: 8, color: '#B97A7E' },
  ];

  const filteredPlatformData = !selectedCategory || selectedCategory === 'TODOS'
    ? biData.platformUsage
    : biData.platformUsage.filter(p => p.category === selectedCategory);

  return (
    <div className="flex h-screen bg-[#FDFCFB] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
            
            {/* Header Ejecutivo */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-1.5 w-6 bg-accent rounded-full" />
                  <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.3em]">Business Intelligence</p>
                </div>
                <h1 className="text-3xl font-black text-primary tracking-tighter">Tablero de Gestión Estratégica</h1>
                <p className="text-sm text-primary/50 font-medium">Análisis de Madurez Digital y Adopción Corporativa en CostaSol</p>
              </div>

              <div className="flex gap-4">
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-[180px] bg-white rounded-2xl shadow-sm border border-primary/5 font-bold text-xs h-10">
                    <Icons.Calendar className="h-4 w-4 mr-2 text-primary/40" />
                    <SelectValue placeholder="Periodo" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="30">Últimos 30 días</SelectItem>
                    <SelectItem value="15">Últimos 15 días</SelectItem>
                    <SelectItem value="7">Últimos 7 días</SelectItem>
                    <SelectItem value="1">Ayer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Tabs defaultValue="uso" className="space-y-6">
              <TabsList className="bg-white p-1 rounded-2xl shadow-sm border border-primary/5 h-12">
                <TabsTrigger value="uso" className="rounded-xl px-6 font-bold text-xs h-full data-[state=active]:bg-primary data-[state=active]:text-white">Uso de Ecosistema</TabsTrigger>
                <TabsTrigger value="normativo" className="rounded-xl px-6 font-bold text-xs h-full data-[state=active]:bg-primary data-[state=active]:text-white">Madurez Normativa</TabsTrigger>
                <TabsTrigger value="asistente" className="rounded-xl px-6 font-bold text-xs h-full data-[state=active]:bg-primary data-[state=active]:text-white">Desempeño IA</TabsTrigger>
              </TabsList>

              {/* TAB: ECOSISTEMA */}
              <TabsContent value="uso" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <KPICard 
                    title="Adopción Digital" 
                    value={biData.stats.avgAdoption} 
                    sub="Meta: 90%" 
                    icon={Icons.Zap} 
                    trend="+3.1%" 
                    tooltip="Porcentaje de colaboradores que utilizan activamente al menos 3 herramientas digitales."
                  />
                  <KPICard 
                    title="Usuarios Activos" 
                    value={biData.stats.activeUsers} 
                    sub="vs periodo anterior" 
                    icon={Icons.Users} 
                    trend="+5.2%" 
                    tooltip="Cantidad única de colaboradores con actividad en las plataformas oficiales."
                  />
                  <KPICard 
                    title="Top Herramienta" 
                    value={biData.stats.topPlatform} 
                    sub="Mayor interacción" 
                    icon={Icons.Award} 
                    trend="+2.4%" 
                    tooltip="La plataforma que registra el mayor volumen de ingresos y tiempo de sesión."
                  />
                  <KPICard 
                    title="Crecimiento Uso" 
                    value="+12%" 
                    sub="Último trimestre" 
                    icon={Icons.TrendingUp} 
                    trend="+1.5%" 
                    tooltip="Incremento porcentual de interacciones totales frente al trimestre pasado."
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-sm bg-white p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                       <div className="space-y-1">
                         <h3 className="text-lg font-black text-primary">Interacción por Plataforma</h3>
                         <p className="text-[10px] text-primary/40 font-bold uppercase">Volumen de accesos totales registrados</p>
                       </div>
                       <div className="flex flex-wrap gap-2">
                         {['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS', 'SOPORTE'].map(cat => (
                           <button 
                            key={cat} 
                            onClick={() => setSelectedCategory(cat)}
                            className={cn(
                              "text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full transition-all",
                              selectedCategory === cat || (!selectedCategory && cat === 'TODOS')
                                ? "bg-primary text-white shadow-md shadow-primary/20" 
                                : "bg-primary/5 text-primary/40 hover:bg-primary/10"
                            )}
                           >
                             {cat}
                           </button>
                         ))}
                       </div>
                    </div>
                    <div className="h-96">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={filteredPlatformData} margin={{ bottom: 60 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            fontSize={10} 
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                          />
                          <YAxis axisLine={false} tickLine={false} fontSize={10} />
                          <Tooltip 
                            contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}} 
                            cursor={{fill: '#F3F4F6'}}
                          />
                          <Bar dataKey="value" fill="#132F4C" radius={[6, 6, 0, 0]} barSize={35} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  <Card className="rounded-[2.5rem] border-none shadow-sm bg-primary text-white p-8 overflow-hidden relative flex flex-col">
                    <div className="relative z-10 space-y-8 flex-1">
                       <div className="space-y-1">
                         <h3 className="text-lg font-black tracking-tight">Top Desempeño Digital</h3>
                         <p className="text-[10px] text-white/40 font-bold uppercase">Herramientas con mayor crecimiento de uso</p>
                       </div>
                       <div className="space-y-6">
                         {biData.platformUsage.slice(0, 5).sort((a,b) => parseFloat(b.growth) - parseFloat(a.growth)).map((p, i) => (
                           <div key={p.name} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-xl font-black text-accent opacity-50">0{i+1}</span>
                                <div>
                                  <p className="text-xs font-bold leading-none">{p.name}</p>
                                  <p className="text-[9px] text-white/40 uppercase font-black">{p.category}</p>
                                </div>
                              </div>
                              <div className="flex flex-col items-end">
                                <span className="text-xs font-black">+{p.growth}%</span>
                                <span className="text-[8px] text-white/30 font-bold">VS ANT</span>
                              </div>
                           </div>
                         ))}
                       </div>
                    </div>
                    <div className="relative z-10 pt-8 border-t border-white/10 mt-8">
                       <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-4">Tendencia Global de Accesos</p>
                       <div className="h-24">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={biData.timeline}>
                              <Area type="monotone" dataKey="acceso" stroke="#AEB8A9" strokeWidth={3} fill="#AEB8A9" fillOpacity={0.2} dot={{r: 4, fill: '#AEB8A9'}} />
                            </AreaChart>
                          </ResponsiveContainer>
                       </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              {/* TAB: NORMATIVO */}
              <TabsContent value="normativo" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <KPICard 
                    title="Gestión Documental" 
                    value={biData.stats.totalActiveDocs} 
                    sub="Documentos Vigentes" 
                    icon={Icons.FileText} 
                    trend="+4.8%" 
                    tooltip="Total de documentos normativos marcados como 'Vigentes' en la Biblioteca de Procesos."
                  />
                  <KPICard 
                    title="Cobertura de Procesos" 
                    value="92%" 
                    sub="Salud Normativa" 
                    icon={Icons.ShieldCheck} 
                    trend="+1.2%" 
                    tooltip="Porcentaje de procesos que cuentan con documentación mínima requerida (Meta: 100%)."
                  />
                  <KPICard 
                    title="Densidad Documental" 
                    value="2.4" 
                    sub="Promedio por proceso" 
                    icon={Icons.Hash} 
                    trend="+0.3" 
                    tooltip="Cantidad promedio de documentos vigentes por cada proceso organizacional."
                  />
                  <KPICard 
                    title="Crecimiento Base" 
                    value="+8.5%" 
                    sub="Este trimestre" 
                    icon={Icons.ChevronUp} 
                    trend="+2.1%" 
                    tooltip="Tasa de creación y actualización de normativa en el periodo actual."
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <div className="space-y-1">
                        <h3 className="text-xl font-black text-primary">Análisis de Documentación por Proceso</h3>
                        <p className="text-xs text-primary/40 font-medium">Volumen y madurez de la base normativa institucional</p>
                      </div>
                      <div className="flex gap-2">
                         {['TODOS', 'estratégico', 'operativo', 'apoyo'].map(type => (
                           <button 
                            key={type} 
                            onClick={() => setProcessTypeFilter(type === 'TODOS' ? null : type)}
                            className={cn(
                              "text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-full transition-all border",
                              (type === 'TODOS' && !processTypeFilter) || processTypeFilter === type 
                                ? "bg-primary text-white border-primary" 
                                : "bg-white text-primary/40 border-primary/10 hover:border-primary/30"
                            )}
                           >
                             {type === 'estratégico' ? 'Dirección' : type === 'operativo' ? 'Cadena Valor' : type === 'apoyo' ? 'Soporte' : 'Todos'}
                           </button>
                         ))}
                      </div>
                    </div>
                    <div className="h-[600px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={biData.docMaturity} layout="vertical" margin={{ left: 140, right: 40 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.05} />
                          <XAxis type="number" axisLine={false} tickLine={false} fontSize={10} hide />
                          <YAxis 
                            dataKey="name" 
                            type="category" 
                            axisLine={false} 
                            tickLine={false} 
                            fontSize={9} 
                            width={130}
                            fontWeight="bold"
                          />
                          <Tooltip 
                            contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}}
                          />
                          <Bar dataKey="docs" name="Documentos Totales" fill="#132F4C" radius={[0, 4, 4, 0]} barSize={15} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>

                <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8">
                  <div className="space-y-1 mb-8">
                    <h3 className="text-xl font-black text-primary">Madurez de Cobertura Documental</h3>
                    <p className="text-xs text-primary/40 font-medium">Capacidad de respuesta operativa basada en documentación vigente</p>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={biData.docMaturity}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.05} />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          fontSize={8} 
                          interval={0}
                          angle={-30}
                          textAnchor="end"
                        />
                        <YAxis axisLine={false} tickLine={false} fontSize={10} domain={[0, 100]} />
                        <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
                        <Line type="monotone" dataKey="coverage" name="Cobertura %" stroke="#AEB8A9" strokeWidth={4} dot={{r: 6, fill: '#AEB8A9', strokeWidth: 0}} activeDot={{r: 8}} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-8 flex items-start gap-3 bg-primary/5 p-4 rounded-2xl">
                    <Icons.Info className="h-5 w-5 text-primary/40 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-primary/60">Análisis Estratégico</p>
                      <p className="text-[11px] text-primary/80 font-medium leading-relaxed">
                        La **Cobertura Documental** mide la suficiencia normativa por proceso. Un proceso alcanza el 100% de madurez cuando cuenta con la tríada documental clave (p.ej. Procedimiento, Instructivo y Formato). Una baja cobertura aumenta el riesgo de dependencia del conocimiento tácito y dificulta la escalabilidad operativa en CostaSol.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* TAB: ASISTENTE */}
              <TabsContent value="asistente" className="animate-fade-in space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <KPICard 
                    title="Efectividad HomiCS" 
                    value={biData.stats.aiSuccessRate} 
                    sub="Resolución Directa" 
                    icon={Icons.Sparkles} 
                    trend="+1.5%" 
                    tooltip="Porcentaje de consultas donde el colaborador logró navegar exitosamente a través de la sugerencia de la IA."
                  />
                  <KPICard 
                    title="Interacciones Guía" 
                    value={Math.floor(520 * dateMultiplier)} 
                    sub="vs periodo anterior" 
                    icon={Icons.MessagesSquare} 
                    trend="+4.2%" 
                    tooltip="Volumen total de diálogos y consultas registradas con la Guía HomiCS."
                  />
                  <KPICard 
                    title="Redirección Exitosa" 
                    value="78%" 
                    sub="Tasa de Clics" 
                    icon={Icons.CornerUpRight} 
                    trend="+2.1%" 
                    tooltip="Casos donde la IA facilitó el acceso directo a una herramienta o documento normativo."
                  />
                  <KPICard 
                    title="Tiempo Optimizado" 
                    value="42h" 
                    sub="Ahorro en Búsqueda" 
                    icon={Icons.Clock} 
                    trend="+5h" 
                    tooltip="Estimación de tiempo ahorrado al reducir la fricción en la búsqueda manual de manuales y enlaces."
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="rounded-[3rem] border-none shadow-sm bg-white p-8 lg:col-span-1">
                     <div className="space-y-1 mb-8">
                       <h3 className="text-lg font-black text-primary">Naturaleza de Consultas</h3>
                       <p className="text-[10px] text-primary/40 font-bold uppercase">Distribución de intención de uso</p>
                     </div>
                     <div className="h-64">
                       <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                           <Pie data={AI_ASSISTANT_STATS} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value">
                             {AI_ASSISTANT_STATS.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                           </Pie>
                           <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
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
                    <div className="space-y-1 mb-8">
                      <h3 className="text-lg font-black text-primary">IA vs Accesos Manuales</h3>
                      <p className="text-[10px] text-primary/40 font-bold uppercase">Tendencia de adopción del asistente inteligente</p>
                    </div>
                    <div className="h-80">
                       <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={biData.timeline}>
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
                           <YAxis axisLine={false} tickLine={false} fontSize={10} />
                           <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
                           <Area type="monotone" dataKey="acceso" name="Accesos Directos" stroke="#132F4C" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" dot={{r: 4}} />
                           <Area type="monotone" dataKey="consultasIA" name="Consultas Guía" stroke="#AEB8A9" strokeWidth={3} fillOpacity={1} fill="url(#colorIA)" dot={{r: 4}} />
                           <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{paddingBottom: '20px', fontSize: '10px', fontWeight: 'bold'}} />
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

function KPICard({ title, value, sub, icon: Icon, trend, tooltip }: any) {
  const isPositive = trend.startsWith('+');
  return (
    <TooltipProvider>
      <UITooltip>
        <TooltipTrigger asChild>
          <Card className="rounded-[2.5rem] bg-white border border-primary/5 p-6 shadow-sm hover:shadow-md transition-all group cursor-help">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <div className={cn(
                "flex items-center gap-1 px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                isPositive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {isPositive ? <Icons.ArrowUpRight className="h-2.5 w-2.5" /> : <Icons.ArrowDownRight className="h-2.5 w-2.5" />}
                {trend}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary/30">{title}</p>
              <h4 className="text-3xl font-black text-primary tracking-tighter">{value}</h4>
              <p className="text-[9px] font-bold text-primary/40 uppercase">{sub}</p>
            </div>
          </Card>
        </TooltipTrigger>
        <TooltipContent className="bg-primary text-white border-none rounded-xl p-3 max-w-xs shadow-2xl">
          <p className="text-[10px] font-bold leading-relaxed">{tooltip}</p>
        </TooltipContent>
      </UITooltip>
    </TooltipProvider>
  );
}
