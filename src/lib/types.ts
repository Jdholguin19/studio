export type Role = 'Administrador' | 'Usuario';

export interface User {
  email: string;
  role: Role;
  name: string;
}

export type ProcessType = 'estratégico' | 'operativo' | 'apoyo';
export type PlatformStatus = 'active' | 'maintenance' | 'hidden';

export interface Platform {
  id: string;
  name: string;
  url: string;
  description: string; // Descripción corta para UI
  aiContext?: string;   // Contexto extendido para el asistente de IA
  icon: string;
  category: string;
  isExternal?: boolean;
  status: PlatformStatus;
}

export interface Process {
  id: string;
  name: string;
  icon: string;
  color: string;
  typeId: string; // Referencia a la categoría
  description: string;
  hidden?: boolean;
}

export interface ProcessCategory {
  id: string;
  name: string;
  label: string;
  color: string;
}

export interface DocumentType {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
}

export interface Document {
  id: string;
  processId: string;
  typeId: string;
  name: string;
  version: string;
  updateDate: string;
  responsible: string;
  status: 'Vigente' | 'Obsoleto';
  url: string;
  hidden?: boolean;
}

export interface AppSettings {
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeImage: string;
  valueChainInput: string;
  valueChainOutput: string;
  platformCategories: string[];
  processCategories: ProcessCategory[];
  documentTypes: DocumentType[];
  collaborators: string[];
}
