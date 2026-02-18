"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Platform, Process, Document, AppSettings, ProcessCategory, DocumentType } from '@/lib/types';
import { PLATFORMS, PROCESSES, MOCK_DOCUMENTS, PROCESS_CATEGORIES, DOCUMENT_TYPES } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface DataContextType {
  platforms: Platform[];
  processes: Process[];
  documents: Document[];
  settings: AppSettings;
  setPlatforms: React.Dispatch<React.SetStateAction<Platform[]>>;
  setProcesses: React.Dispatch<React.SetStateAction<Process[]>>;
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [platforms, setPlatforms] = useState<Platform[]>(PLATFORMS);
  const [processes, setProcesses] = useState<Process[]>(PROCESSES);
  const [documents, setDocuments] = useState<Document[]>(MOCK_DOCUMENTS);
  const [settings, setSettings] = useState<AppSettings>({
    welcomeTitle: 'HomiCS',
    welcomeSubtitle: 'Ecosistema inteligente de CostaSol.',
    welcomeImage: PlaceHolderImages.find(img => img.id === 'team-background')?.imageUrl || '',
    valueChainInput: 'NECESIDADES Y EXPECTATIVAS DE CLIENTES',
    valueChainOutput: 'SATISFACCIÓN DE CLIENTES',
    platformCategories: ['TODOS', 'VENTAS', 'OPERACIONES', 'RECURSOS', 'SOPORTE'],
    processCategories: PROCESS_CATEGORIES,
    documentTypes: DOCUMENT_TYPES,
    collaborators: ['Juan Pérez', 'María López', 'Carlos Ruiz', 'Ana García', 'Roberto Sánchez', 'Elena Torres'],
    products: ['CASAS', 'DEPARTAMENTOS', 'TERRENOS', 'ESTABLECIMIENTOS COMERCIALES']
  });

  return (
    <DataContext.Provider value={{ 
      platforms, processes, documents, settings,
      setPlatforms, setProcesses, setDocuments, setSettings 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
