
"use client"

import React, { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PROCESSES, DOCUMENT_TYPES, MOCK_DOCUMENTS } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';

export default function ProcessDetailPage() {
  const { processId } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);

  const process = useMemo(() => 
    PROCESSES.find(p => p.id === processId), 
    [processId]
  );

  const filteredDocuments = useMemo(() => 
    MOCK_DOCUMENTS.filter(doc => doc.processId === processId && (selectedTypeId ? doc.typeId === selectedTypeId : true)),
    [processId, selectedTypeId]
  );

  const handleDocClick = (docUrl: string) => {
    if (docUrl === '#') {
      toast({
        title: "Acceso a SharePoint",
        description: "En un entorno real, esto redirigiría al documento en SharePoint.",
        variant: "default",
      });
    } else {
      window.open(docUrl, '_blank');
    }
  };

  if (!user || !process) return null;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            
            {/* Back Button */}
            <button 
              onClick={() => router.back()}
              className="group flex items-center gap-2 text-primary/40 hover:text-primary transition-colors text-[9px] font-black uppercase tracking-[0.2em]"
            >
              <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
              Volver al Mapa
            </button>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl"
                  style={{ backgroundColor: process.color }}
                >
                  {(Icons as any)[process.icon] ? React.createElement((Icons as any)[process.icon], { className: "h-8 w-8" }) : <Icons.FileText />}
                </div>
                <div className="space-y-1">
                  <h1 className="text-3xl font-black text-primary tracking-tighter leading-none">{process.name}</h1>
                  <p className="text-sm text-muted-foreground font-medium">{process.description}</p>
                </div>
              </div>
              
              {user.role === 'Administrador' && (
                <Button className="rounded-2xl gap-2 h-12 px-6 shadow-lg">
                  <Icons.Plus className="h-4 w-4" /> Agregar Documento
                </Button>
              )}
            </div>

            {/* Document Types Selector */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/30 px-1">Filtros Normativos</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {DOCUMENT_TYPES.map((type) => {
                  const IconComponent = (Icons as any)[type.icon] || Icons.File;
                  const isActive = selectedTypeId === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedTypeId(isActive ? null : type.id)}
                      className={cn(
                        "flex flex-col items-center gap-3 p-6 rounded-[2rem] transition-all border",
                        isActive 
                          ? "bg-primary text-white border-primary shadow-xl scale-105" 
                          : "bg-white text-primary border-primary/5 hover:border-primary/20 hover:shadow-md"
                      )}
                    >
                      <IconComponent className={cn("h-6 w-6", isActive ? "text-accent" : "text-primary")} />
                      <span className="text-[9px] font-black uppercase tracking-widest text-center leading-tight">{type.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Document List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/30">
                  {selectedTypeId 
                    ? `Resultados: ${DOCUMENT_TYPES.find(t => t.id === selectedTypeId)?.name}`
                    : "Acervo Documental Completo"}
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDocuments.length > 0 ? (
                  filteredDocuments.map((doc) => (
                    <Card 
                      key={doc.id} 
                      className="premium-card cursor-pointer group hover:border-primary/20 border border-primary/5 bg-white shadow-sm rounded-[2.5rem] overflow-hidden transition-all duration-300"
                      onClick={() => handleDocClick(doc.url)}
                    >
                      <CardContent className="p-8 space-y-6">
                        <div className="flex justify-between items-start">
                          <div className="p-3 bg-primary/5 rounded-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            {(Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'] ? 
                              React.createElement((Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'], { className: "h-6 w-6" }) : <Icons.FileText />}
                          </div>
                          <Badge variant={doc.status === 'Vigente' ? 'secondary' : 'destructive'} className="rounded-full text-[8px] font-black px-3">
                            {doc.status.toUpperCase()}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="text-lg font-black text-primary group-hover:text-accent transition-colors leading-tight">
                            {doc.name}
                          </h4>
                          <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                            <span>Rev {doc.version}</span>
                            <span className="opacity-20">•</span>
                            <span>{doc.updateDate}</span>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-primary/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icons.User className="h-3 w-3 text-primary/40" />
                            <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest truncate max-w-[120px]">
                              Resp: {doc.responsible}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-accent text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                            <Icons.ExternalLink className="h-4 w-4" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full py-24 text-center border-2 border-dashed border-primary/5 rounded-[3rem] bg-primary/[0.01]">
                    <Icons.FileX className="h-12 w-12 text-primary/10 mx-auto mb-4" />
                    <p className="text-sm font-bold text-primary/20 uppercase tracking-[0.2em]">Sin documentos en esta categoría</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
