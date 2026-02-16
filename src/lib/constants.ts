
import { Platform, Process, DocumentType, Document } from './types';

export const PLATFORMS: Platform[] = [
  { 
    id: '1', 
    name: 'PanoramiCS', 
    url: 'https://3d.costasol.com.ec', 
    description: 'Mapa virtual 3D interactivo para mostrar proyectos. Actualizado trimestralmente para reducir el ciclo de ventas.', 
    icon: 'Layers', 
    category: 'ventas'
  },
  { 
    id: '2', 
    name: 'AcademiCS', 
    url: 'https://academics.costasol.com.ec', 
    description: 'Plataforma MOOC con IA para capacitación y onboarding. Genera cursos estructurados y bancos de preguntas.', 
    icon: 'GraduationCap', 
    category: 'recursos' 
  },
  { 
    id: '3', 
    name: 'LeadCS', 
    url: 'https://leadcs.costasol.com.ec', 
    description: 'Dashboard ejecutivo con KPIs y tendencias para Ventas, Marketing, Servicio al Cliente y Legal.', 
    icon: 'TrendingUp', 
    category: 'operaciones' 
  },
  { 
    id: '4', 
    name: 'MeetiCS', 
    url: 'https://meetics.costasol.com.ec', 
    description: 'Grabación de reuniones con IA. Genera resúmenes y compromisos. Integrado con PlaniCS.', 
    icon: 'Video', 
    category: 'operaciones' 
  },
  { 
    id: '5', 
    name: 'MetriCS', 
    url: 'https://metrics.costasol.com.ec', 
    description: 'Gestión del desempeño y cultura. Incluye SGD, reuniones RAP, Hall of Fame y Rally de Estrellas.', 
    icon: 'Target', 
    category: 'recursos' 
  },
  { 
    id: '6', 
    name: 'PlaniCS', 
    url: 'https://planics.costasol.com.ec', 
    description: 'Gestión de tareas y cronogramas. Permite creación por voz e integración con MeetiCS y MetriCS.', 
    icon: 'ClipboardList', 
    category: 'operaciones' 
  },
  { 
    id: '7', 
    name: 'SinergiCS', 
    url: 'https://sinergics.costasol.com.ec/', 
    description: 'Control de avance de obra para contratistas y fiscalizadores. Seguimiento de Puntos de Control.', 
    icon: 'HardHat', 
    category: 'operaciones' 
  },
  { 
    id: '8', 
    name: 'TickeCS', 
    url: 'https://tickecs.costasol.com.ec', 
    description: 'Reporte de incidentes técnicos y emergencias al equipo de Tecnología. Solo para soporte.', 
    icon: 'Ticket', 
    category: 'soporte' 
  },
  { 
    id: '9', 
    name: 'Kissflow', 
    url: 'https://thaliavictoria.kissflow.com', 
    description: 'Automatización de flujos de trabajo: pagos, aprobaciones de compras y documentos de clientes.', 
    icon: 'Workflow', 
    category: 'operaciones',
    isExternal: true
  },
  { 
    id: '10', 
    name: 'Cotizador', 
    url: 'https://cotizador.costasol.com.ec', 
    description: 'Herramienta comercial para generar proformas y propuestas a prospectos.', 
    icon: 'Calculator', 
    category: 'ventas' 
  },
  { 
    id: '11', 
    name: 'DPE', 
    url: 'https://dpe.costasol.com.ec', 
    description: 'Seguimiento de fechas de cumplimiento de tareas. Ideal para planificación de urbanismo.', 
    icon: 'Clock', 
    category: 'operaciones' 
  },
  { 
    id: '12', 
    name: 'Tareas Limpieza', 
    url: 'https://activity.costasol.com.ec', 
    description: 'Registro de cumplimiento de tareas programadas específicamente para el equipo de Limpieza.', 
    icon: 'Brush', 
    category: 'soporte' 
  },
  { 
    id: '13', 
    name: 'Avance Semanal Obra', 
    url: 'https://avances.costasol.com.ec', 
    description: 'App para inspectores. Registro semanal de avance de contratistas frente al cronograma.', 
    icon: 'CalendarDays', 
    category: 'operaciones' 
  }
];

export const PROCESSES: Process[] = [
  // PROCESOS DE DIRECCIÓN (ESTRATÉGICOS)
  { id: 'plan-estrategica', name: 'Planificación Estratégica', icon: 'Target', color: '#132F4C', type: 'estratégico', description: 'Dirección y futuro de la organización.' },
  { id: 'estrategia-finan', name: 'Estrategia Financiera', icon: 'LineChart', color: '#132F4C', type: 'estratégico', description: 'Sostenibilidad y crecimiento económico.' },
  { id: 'estrategia-mkt', name: 'Estrategia de Marketing', icon: 'Megaphone', color: '#132F4C', type: 'estratégico', description: 'Posicionamiento y marca CostaSol.' },
  
  // PROCESOS DE CADENA DE VALOR (OPERATIVOS)
  { id: 'ventas', name: 'Ventas', icon: 'Handshake', color: '#AEB8A9', type: 'operativo', description: 'Cierre de negocios y gestión comercial.' },
  { id: 'diseno', name: 'Diseño', icon: 'DraftingCompass', color: '#AEB8A9', type: 'operativo', description: 'Conceptualización y arquitectura.' },
  { id: 'presupuesto', name: 'Presupuesto', icon: 'Calculator', color: '#AEB8A9', type: 'operativo', description: 'Análisis de costos y recursos.' },
  { id: 'compras', name: 'Compras', icon: 'ShoppingCart', color: '#AEB8A9', type: 'operativo', description: 'Gestión de suministros y proveedores.' },
  { id: 'bodega', name: 'Bodega', icon: 'Warehouse', color: '#AEB8A9', type: 'operativo', description: 'Control de inventarios y materiales.' },
  { id: 'construccion', name: 'Construcción', icon: 'Hammer', color: '#AEB8A9', type: 'operativo', description: 'Ejecución física de proyectos.' },
  { id: 'fiscalizacion', name: 'Fiscalización', icon: 'CheckSquare', color: '#AEB8A9', type: 'operativo', description: 'Auditoría técnica de obra.' },
  { id: 'servicio-cliente', name: 'Servicio al Cliente', icon: 'Headset', color: '#AEB8A9', type: 'operativo', description: 'Atención y solución de dudas.' },
  { id: 'postventa', name: 'Gestión Postventa', icon: 'HeartHandshake', color: '#AEB8A9', type: 'operativo', description: 'Garantía y satisfacción continua.' },
  
  // PROCESOS DE SOPORTE (APOYO)
  { id: 'legal', name: 'Gestión Legal', icon: 'Gavel', color: '#B97A7E', type: 'apoyo', description: 'Cumplimiento normativo y contratos.' },
  { id: 'sistemas', name: 'Gestión y Mantenimiento de Sistemas', icon: 'Cpu', color: '#B97A7E', type: 'apoyo', description: 'Infraestructura tecnológica y HomiCS.' },
  { id: 'contabilidad', name: 'Contabilidad', icon: 'Receipt', color: '#B97A7E', type: 'apoyo', description: 'Registro y control financiero.' },
  { id: 'maquinaria', name: 'Mantenimiento de Maquinaria', icon: 'Truck', color: '#B97A7E', type: 'apoyo', description: 'Estado óptimo de flota y equipos.' },
  { id: 'credito', name: 'Crédito y Cobranzas', icon: 'Wallet', color: '#B97A7E', type: 'apoyo', description: 'Recuperación de cartera y pagos.' },
  { id: 'administracion', name: 'Administración', icon: 'Building', color: '#B97A7E', type: 'apoyo', description: 'Servicios corporativos generales.' },
  { id: 'ciudadela', name: 'Mantenimiento de Ciudadela', icon: 'Trees', color: '#B97A7E', type: 'apoyo', description: 'Cuidado de áreas comunes y urbanismo.' },
  { id: 'control-interno', name: 'Control Interno y Procesos', icon: 'ShieldCheck', color: '#B97A7E', type: 'apoyo', description: 'Auditoría de procesos y SIG.' },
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
  { id: 'd2', processId: 'ventas', typeId: 'politicas', name: 'Política de Descuentos Especiales', version: 'v1.0', updateDate: '2023-11-20', responsible: 'María López', status: 'Vigente', url: '#' },
  { id: 'd3', processId: 'construccion', typeId: 'instructivos', name: 'Instructivo de Seguridad en Obra', version: 'v3.0', updateDate: '2024-01-10', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  { id: 'd4', processId: 'plan-estrategica', typeId: 'manuales', name: 'Manual de Identidad Visual Proyectos', version: 'v1.5', updateDate: '2024-03-01', responsible: 'Ana García', status: 'Vigente', url: '#' },
];
