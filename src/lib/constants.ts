import { Platform, Process, DocumentType, Document, ProcessCategory } from './types';

export const PLATFORMS: Platform[] = [
  { 
    id: '1', 
    name: 'PanoramiCS', 
    url: 'https://3d.costasol.com.ec', 
    description: 'Mapa virtual 3D interactivo para mostrar proyectos.', 
    aiContext: 'Principal herramienta de ventas inmersiva. Se usa para cierres remotos y visualización de acabados.',
    icon: 'Layers', 
    category: 'VENTAS',
    status: 'active'
  },
  { 
    id: '2', 
    name: 'AcademiCS', 
    url: 'https://academics.costasol.com.ec', 
    description: 'Plataforma MOOC con IA para capacitación.', 
    aiContext: 'Sistema de e-learning para onboarding. Los empleados consultan aquí sus cursos de inducción.',
    icon: 'GraduationCap', 
    category: 'RECURSOS',
    status: 'active'
  },
  { 
    id: '3', 
    name: 'LeadCS', 
    url: 'https://leadcs.costasol.com.ec', 
    description: 'Dashboard ejecutivo con KPIs y tendencias.', 
    aiContext: 'Analítica de ventas y marketing. Cruza leads con cierres reales.',
    icon: 'TrendingUp', 
    category: 'OPERACIONES',
    status: 'active'
  },
  { 
    id: '4', 
    name: 'MeetiCS', 
    url: 'https://meetics.costasol.com.ec', 
    description: 'Grabación de reuniones con IA.', 
    aiContext: 'Registra actas automáticamente. Ideal para minutas de gerencia.',
    icon: 'Video', 
    category: 'OPERACIONES',
    status: 'maintenance'
  },
  { 
    id: '7', 
    name: 'SinergiCS', 
    url: 'https://sinergics.costasol.com.ec/', 
    description: 'Control de avance de obra para fiscalizadores.', 
    aiContext: 'Gestión técnica en campo. Reportes de hitos de construcción.',
    icon: 'HardHat', 
    category: 'OPERACIONES',
    status: 'active'
  }
];

export const PROCESS_CATEGORIES: ProcessCategory[] = [
  { id: 'estratégico', name: 'Dirección', label: 'Estratégico', color: '#132F4C' },
  { id: 'operativo', name: 'Cadena de Valor', label: 'Operativo', color: '#AEB8A9' },
  { id: 'apoyo', name: 'Soporte', label: 'Apoyo', color: '#B97A7E' },
];

export const PROCESSES: Process[] = [
  { id: 'plan-estrategica', name: 'Planificación Estratégica', icon: 'Target', color: '#132F4C', typeId: 'estratégico', description: 'Dirección y futuro de la organización.' },
  { id: 'ventas', name: 'Ventas', icon: 'Handshake', color: '#AEB8A9', typeId: 'operativo', description: 'Cierre de negocios y gestión comercial.' },
  { id: 'mantenimiento', name: 'Mantenimiento de Ciudadela', icon: 'Settings', color: '#AEB8A9', typeId: 'operativo', description: 'Preservación de activos y áreas comunes.' },
  { id: 'legal', name: 'Gestión Legal', icon: 'Gavel', color: '#B97A7E', typeId: 'apoyo', description: 'Cumplimiento normativo y contratos.' },
  { id: 'control-interno', name: 'Control Interno y Procesos', icon: 'ShieldCheck', color: '#B97A7E', typeId: 'apoyo', description: 'Auditoría y mejora continua.' },
];

export const DOCUMENT_TYPES: DocumentType[] = [
  { id: 'procedimientos', name: 'Procedimientos', icon: 'FileCode', enabled: true },
  { id: 'instructivos', name: 'Instructivos', icon: 'FileQuestion', enabled: true },
  { id: 'politicas', name: 'Políticas', icon: 'ShieldAlert', enabled: true },
  { id: 'manuales', name: 'Manuales', icon: 'BookOpenText', enabled: true },
  { id: 'formatos', name: 'Formatos', icon: 'FileSpreadsheet', enabled: true },
  { id: 'flujogramas', name: 'Flujogramas', icon: 'Network', enabled: true },
];

export const MOCK_DOCUMENTS: Document[] = [
  { id: 'd1', processId: 'ventas', typeId: 'procedimientos', name: 'Procedimiento de Cierre de Venta', version: 'v2.1', updateDate: '2024-02-15', responsible: 'Juan Pérez', status: 'Vigente', url: '#' },
  { id: 'd2', processId: 'ventas', typeId: 'politicas', name: 'Política de Descuentos Especiales', version: 'v1.0', updateDate: '2024-01-10', responsible: 'María López', status: 'Vigente', url: '#' },
  { id: 'd3', processId: 'mantenimiento', typeId: 'instructivos', name: 'Instructivo de Seguridad en Obra', version: 'v1.2', updateDate: '2024-03-05', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  { id: 'd4', processId: 'plan-estrategica', typeId: 'manuales', name: 'Manual de Identidad Visual Proyectos', version: 'v1.5', updateDate: '2024-03-01', responsible: 'Ana García', status: 'Vigente', url: '#' },
  { id: 'd5', processId: 'legal', typeId: 'procedimientos', name: 'Procedimiento de Revisión de Contratos', version: 'v3.0', updateDate: '2024-02-20', responsible: 'Roberto Sánchez', status: 'Vigente', url: '#' },
  { id: 'd6', processId: 'control-interno', typeId: 'formatos', name: 'Formato de Auditoría de Procesos', version: 'v1.1', updateDate: '2024-03-15', responsible: 'Elena Torres', status: 'Vigente', url: '#' },
];
