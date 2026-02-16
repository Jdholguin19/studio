export type Role = 'Administrador' | 'Usuario';

export interface User {
  email: string;
  role: Role;
  name: string;
}

export type ProcessType = 'estratégico' | 'operativo' | 'apoyo';

export interface Platform {
  id: string;
  name: string;
  url: string;
  description: string;
  icon: string;
  category: 'operaciones' | 'ventas' | 'soporte' | 'recursos' | 'especial';
  isExternal?: boolean;
  hidden?: boolean;
}

export interface Process {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: ProcessType;
  description: string;
  hidden?: boolean;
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
  products: string[];
}
