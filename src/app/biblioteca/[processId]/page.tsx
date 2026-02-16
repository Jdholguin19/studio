"use client"

import React, { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { PROCESSES, DOCUMENT_TYPES, MOCK_DOCUMENTS } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';

export default function ProcessDetailPage() {
  const { processId } = useParams();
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
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{ backgroundColor: process.color }}
                >
                  {(Icons as any)[process.icon] ? React.createElement((Icons as any)[process.icon], { className: "h-8 w-8" }) : <Icons.FileText />}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-primary">{process.name}</h1>
                  <p className="text-muted-foreground">Documentación y normativas del proceso.</p>
                </div>
              </div>
              
              {user.role === 'Administrador' && (
                <Button className="rounded-xl gap-2">
                  <Icons.Plus className="h-4 w-4" /> Agregar Documento
                </Button>
              )}
            </div>

            {/* Document Types Selector */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-1">Tipos Documentales</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {DOCUMENT_TYPES.map((type) => {
                  const IconComponent = (Icons as any)[type.icon] || Icons.File;
                  const isActive = selectedTypeId === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedTypeId(isActive ? null : type.id)}
                      className={cn(
                        "flex flex-col items-center gap-3 p-6 rounded-2xl transition-all border",
                        isActive 
                          ? "bg-primary text-white border-primary shadow-xl scale-105" 
                          : "bg-white text-primary border-primary/5 hover:border-primary/20 hover:shadow-md"
                      )}
                    >
                      <IconComponent className={cn("h-7 w-7", isActive ? "text-accent" : "text-primary")} />
                      <span className="text-xs font-bold text-center">{type.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Document List */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-1">
                {selectedTypeId 
                  ? `Mostrando: ${DOCUMENT_TYPES.find(t => t.id === selectedTypeId)?.name}`
                  : "Todos los Documentos"}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDocuments.length > 0 ? (
                  filteredDocuments.map((doc) => (
                    <Card 
                      key={doc.id} 
                      className="premium-card cursor-pointer group hover:border-primary/20 border border-transparent shadow-sm"
                      onClick={() => handleDocClick(doc.url)}
                    >
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="p-2 bg-secondary/30 rounded-lg text-primary">
                            {(Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'] ? 
                              React.createElement((Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'], { className: "h-5 w-5" }) : <Icons.FileText />}
                          </div>
                          <Badge variant={doc.status === 'Vigente' ? 'secondary' : 'destructive'} className="rounded-md">
                            {doc.status}
                          </Badge>
                        </div>
                        
                        <div className="space-y-1">
                          <h4 className="font-bold text-primary group-hover:text-primary/70 transition-colors leading-snug">
                            {doc.name}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Versión: <b>{doc.version}</b></span>
                            <span>•</span>
                            <span>Actualizado: <b>{doc.updateDate}</b></span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-muted/50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icons.User className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">Resp: {doc.responsible}</span>
                          </div>
                          <Icons.ExternalLink className="h-4 w-4 text-primary/30 group-hover:text-primary transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full py-16 text-center border-2 border-dashed border-muted rounded-2xl">
                    <Icons.FileX className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No se encontraron documentos para esta categoría.</p>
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