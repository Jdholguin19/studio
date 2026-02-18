
"use client"

import React, { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useData } from '@/hooks/use-data';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { DOCUMENT_TYPES } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';
import { ArrowLeft, Plus, Edit2, ExternalLink, FileX, User, Trash2, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ProcessDetailPage() {
  const { processId } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { processes, documents, setDocuments } = useData();
  const [selectedTypeId, setSelectedTypeId] = useState<string | null>(null);
  
  // Admin State
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<any>(null);

  const isAdmin = user?.role === 'Administrador';

  const process = useMemo(() => 
    processes.find(p => p.id === processId), 
    [processes, processId]
  );

  const filteredDocuments = useMemo(() => 
    documents.filter(doc => 
      doc.processId === processId && 
      (selectedTypeId ? doc.typeId === selectedTypeId : true) &&
      (doc.status === 'Vigente' || isAdmin)
    ),
    [documents, processId, selectedTypeId, isAdmin]
  );

  const handleDocClick = (docUrl: string) => {
    if (!docUrl || docUrl === '#') {
      toast({
        title: "Enlace no configurado",
        description: "El administrador aún no ha configurado el enlace a SharePoint para este documento.",
        variant: "destructive",
      });
    } else {
      window.open(docUrl, '_blank');
    }
  };

  const handleSaveDocument = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const docData = {
      id: editingDoc?.id || Math.random().toString(36).substr(2, 9),
      processId: processId as string,
      typeId: formData.get('typeId') as string,
      name: formData.get('name') as string,
      version: formData.get('version') as string,
      updateDate: new Date().toISOString().split('T')[0],
      responsible: formData.get('responsible') as string,
      status: formData.get('status') as 'Vigente' | 'Obsoleto',
      url: formData.get('url') as string
    };

    if (editingDoc) {
      setDocuments(prev => prev.map(d => d.id === editingDoc.id ? docData : d));
      toast({ title: "Documento actualizado" });
    } else {
      setDocuments(prev => [...prev, docData]);
      toast({ title: "Documento creado" });
    }
    setIsDocModalOpen(false);
    setEditingDoc(null);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    toast({ title: "Documento eliminado", variant: "destructive" });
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
              
              {isAdmin && (
                <Dialog open={isDocModalOpen} onOpenChange={(open) => {
                  setIsDocModalOpen(open);
                  if (!open) setEditingDoc(null);
                }}>
                  <DialogTrigger asChild>
                    <Button className="rounded-2xl gap-2 h-12 px-6 shadow-lg bg-primary text-white">
                      <Plus className="h-4 w-4" /> Agregar Documento
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-[2.5rem] bg-white border-none shadow-2xl max-w-xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-black text-primary">
                        {editingDoc ? 'Configurar Documento' : 'Nuevo Documento Normativo'}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSaveDocument} className="space-y-5 pt-4">
                      {/* Name - Full Width */}
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest">Nombre del Documento</Label>
                        <Input 
                          name="name" 
                          defaultValue={editingDoc?.name} 
                          className="rounded-xl h-12 text-md font-bold border-primary/10" 
                          placeholder="Ej: Manual de Identidad Corporativa"
                          required 
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Tipo de Documento</Label>
                          <Select name="typeId" defaultValue={editingDoc?.typeId || DOCUMENT_TYPES[0].id}>
                            <SelectTrigger className="rounded-xl h-12 border-primary/10">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                              {DOCUMENT_TYPES.map(t => (
                                <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Vigencia / Estado</Label>
                          <Select name="status" defaultValue={editingDoc?.status || 'Vigente'}>
                            <SelectTrigger className="rounded-xl h-12 border-primary/10">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                              <SelectItem value="Vigente">Vigente (Visible para todos)</SelectItem>
                              <SelectItem value="Obsoleto">No Vigente (Oculto para usuarios)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Versión (ej: v1.0)</Label>
                          <Input name="version" defaultValue={editingDoc?.version} className="rounded-xl h-12 border-primary/10" required />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest">Responsable</Label>
                          <Input name="responsible" defaultValue={editingDoc?.responsible} className="rounded-xl h-12 border-primary/10" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest">Enlace SharePoint / URL</Label>
                        <Input name="url" defaultValue={editingDoc?.url} placeholder="https://..." className="rounded-xl h-12 border-primary/10" />
                      </div>

                      <div className="flex gap-3 pt-4">
                        {editingDoc && (
                          <Button 
                            type="button" 
                            variant="destructive"
                            onClick={() => handleDeleteDocument(editingDoc.id)}
                            className="rounded-xl h-12 px-6"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                        <Button type="submit" className="flex-1 bg-primary text-white rounded-xl h-12 font-bold">
                          Guardar Cambios Normativos
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                {filteredDocuments.length > 0 ? (
                  filteredDocuments.map((doc) => (
                    <Card 
                      key={doc.id} 
                      className={cn(
                        "premium-card cursor-pointer group hover:border-primary/20 border border-primary/5 bg-white shadow-sm rounded-[2.5rem] overflow-hidden transition-all duration-300 relative",
                        doc.status !== 'Vigente' && "opacity-60 grayscale-[0.5]"
                      )}
                    >
                      <CardContent className="p-8 space-y-6" onClick={() => handleDocClick(doc.url)}>
                        <div className="flex justify-between items-start">
                          <div className="p-3 bg-primary/5 rounded-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            {(Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'] ? 
                              React.createElement((Icons as any)[DOCUMENT_TYPES.find(t => t.id === doc.typeId)?.icon || 'FileText'], { className: "h-6 w-6" }) : <Icons.FileText />}
                          </div>
                          <div className="flex gap-2">
                            {doc.status !== 'Vigente' && (
                              <Badge variant="destructive" className="rounded-full text-[8px] font-black px-3 gap-1">
                                <EyeOff className="h-2.5 w-2.5" /> NO VIGENTE
                              </Badge>
                            )}
                            <Badge variant={doc.status === 'Vigente' ? 'secondary' : 'outline'} className="rounded-full text-[8px] font-black px-3">
                              {doc.status.toUpperCase()}
                            </Badge>
                          </div>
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
                            <User className="h-3 w-3 text-primary/40" />
                            <span className="text-[9px] font-black text-primary/40 uppercase tracking-widest truncate max-w-[120px]">
                              Resp: {doc.responsible}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-accent text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                            <ExternalLink className="h-4 w-4" />
                          </div>
                        </div>
                      </CardContent>

                      {isAdmin && (
                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingDoc(doc);
                              setIsDocModalOpen(true);
                            }}
                            className="p-2 bg-primary/90 text-white rounded-xl shadow-lg hover:bg-primary"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full py-24 text-center border-2 border-dashed border-primary/5 rounded-[3rem] bg-primary/[0.01]">
                    <FileX className="h-12 w-12 text-primary/10 mx-auto mb-4" />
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
