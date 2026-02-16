export type Role = 'Administrador' | 'Usuario';

export interface User {
  email: string;
  role: Role;
  name: string;
}

export interface Platform {
  id: string;
  name: string;
  url: string;
  description: string;
  icon: string;
  category: 'operaciones' | 'ventas' | 'soporte' | 'recursos' | 'especial';
}

export interface Process {
  id: string;
  name: string;
  icon: string;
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
}