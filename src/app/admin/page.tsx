"use client"

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PLATFORMS, PROCESSES, MOCK_DOCUMENTS } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function AdminPage() {
  const { user } = useAuth();

  if (!user || user.role !== 'Administrador') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Icons.ShieldAlert className="h-16 w-16 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold">Acceso Denegado</h1>
          <p className="text-muted-foreground">Solo personal administrativo puede ver este panel.</p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Plataformas', value: PLATFORMS.length, icon: Icons.Grid3X3, color: 'text-primary' },
    { label: 'Procesos', value: PROCESSES.length, icon: Icons.Network, color: 'text-accent-foreground' },
    { label: 'Documentos', value: MOCK_DOCUMENTS.length, icon: Icons.FileText, color: 'text-primary' },
    { label: 'Obsoletos', value: 0, icon: Icons.History, color: 'text-destructive' },
  ];

  const chartData = PROCESSES.map(p => ({
    name: p.name,
    docs: MOCK_DOCUMENTS.filter(d => d.processId === p.id).length
  }));

  const activityLog = [
    { user: 'Juan Pérez', action: 'Actualizó Procedimiento de Ventas', date: 'Hace 2 horas' },
    { user: 'Sistema', action: 'Copia de seguridad semanal completada', date: 'Hace 5 horas' },
    { user: 'María López', action: 'Agregó nueva política corporativa', date: 'Hace 1 día' },
    { user: 'Admin', action: 'Activó módulo de fiscalización', date: 'Hace 2 días' },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-primary">Panel de Administración</h1>
              <p className="text-muted-foreground">Monitoreo de plataformas y gestión de procesos corporativos.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <Card key={stat.label} className="border-none shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className={cn("p-4 rounded-xl bg-muted/50", stat.color)}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Chart */}
              <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Distribución de Documentos por Proceso</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: 'rgba(19, 47, 76, 0.05)' }}
                      />
                      <Bar dataKey="docs" fill="#132F4C" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Activity Log */}
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Icons.Activity className="h-5 w-5" /> Registro de Actividad
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {activityLog.map((log, i) => (
                      <div key={i} className="p-4 flex gap-3 hover:bg-muted/30 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold shrink-0">
                          {log.user.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm text-primary font-medium">{log.action}</p>
                          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                            <span>{log.user}</span>
                            <span>•</span>
                            <span>{log.date}</span>
                          </div>
                        </div>
                      </div>
                    ))}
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

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}