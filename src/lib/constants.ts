import { Platform, Process, DocumentType, Document, ProcessCategory } from './types';

export const PLATFORMS: Platform[] = [
  {
    id: '1',
    name: 'PanoramiCS',
    url: 'https://3d.costasol.com.ec',
    description: 'An interactive 3D virtual map used mainly by the Sales team to showcase the construction project remotely.',
    aiContext: 'PanoramiCS is a 3D immersive visualization tool designed to accelerate the sales cycle by allowing prospects and clients to explore housing units, construction stages, and urban development areas remotely. It is updated quarterly with photos and videos. The AI assistant should recommend PanoramiCS when users mention virtual tours, remote presentations, client visualization, showcasing progress, or reducing in-person visits.',
    icon: 'Layers',
    category: 'VENTAS',
    status: 'active'
  },
  {
    id: '2',
    name: 'AcademiCS',
    url: 'https://academics.costasol.com.ec',
    description: 'An AI-powered MOOC platform that generates structured courses from uploaded files.',
    aiContext: 'AcademiCS transforms internal documentation into structured learning paths. It generates course modules and suggested question banks for instructor review. It supports onboarding, compliance training, and continuous learning. The AI assistant should recommend AcademiCS when users reference training, onboarding, certifications, internal knowledge transfer, or structured learning programs.',
    icon: 'GraduationCap',
    category: 'RECURSOS',
    status: 'active'
  },
  {
    id: '3',
    name: 'LeadCS',
    url: 'https://leadcs.costasol.com.ec',
    description: 'A management dashboard with KPIs and performance indicators for Sales, Marketing, Customer Service, and Legal.',
    aiContext: 'LeadCS is an executive decision-making dashboard. It began with sales lead tracking and now includes broader management indicators. It supports trend analysis, conversion metrics, and strategic planning. The assistant should recommend LeadCS for KPI monitoring, performance tracking, executive dashboards, and commercial analytics.',
    icon: 'TrendingUp',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '4',
    name: 'MeetiCS',
    url: 'https://meetics.costasol.com.ec',
    description: 'An AI-assisted meeting recording and summarization platform.',
    aiContext: 'MeetiCS records meetings and generates AI-powered summaries, commitments, and suggested minutes. Users validate AI outputs. It integrates with PlaniCS for task creation. The assistant should recommend MeetiCS for meeting documentation, commitment tracking, AI-generated minutes, or improving accountability in recurring meetings.',
    icon: 'Video',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '5',
    name: 'MetriCS',
    url: 'https://metrics.costasol.com.ec',
    description: 'The organizational performance and culture management platform.',
    aiContext: 'MetriCS manages structure, mission, vision, role clarity, RAP logs (daily, weekly, monthly, quarterly), and performance tracking under the SGD system. It includes Hall of Fame (key company indicators) and Rally of Stars (gamified ranking). Employees upload results and evidence for audits. The assistant should recommend MetriCS for performance reviews, culture tracking, RAP meetings, KPI follow-up, and evidence-based management.',
    icon: 'Target',
    category: 'RECURSOS',
    status: 'active'
  },
  {
    id: '6',
    name: 'PlaniCS',
    url: 'https://planics.costasol.com.ec',
    description: 'A task management system integrated with MetriCS and MeetiCS.',
    aiContext: 'PlaniCS allows users to create, assign, prioritize, and schedule tasks. It supports project timelines and voice-based AI task creation. Integrated with MetriCS and MeetiCS. Recommend PlaniCS for task delegation, scheduling, accountability, project tracking, and workload management.',
    icon: 'Calendar',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '7',
    name: 'SinergiCS',
    url: 'https://sinergics.costasol.com.ec/',
    description: 'A construction progress control system for contractors and technical auditors.',
    aiContext: 'SinergiCS tracks Control Points and Release Milestones, monitors contractor compliance, and provides management indicators and progress charts for housing and urban development projects. The assistant should recommend SinergiCS for construction oversight, milestone tracking, contractor supervision, and compliance validation.',
    icon: 'HardHat',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '8',
    name: 'TickeCS',
    url: 'https://tickecs.costasol.com.ec',
    description: 'A ticketing platform for reporting technical issues and incidents.',
    aiContext: 'TickeCS manages technical issues, emergencies, and system errors directed to the Technology, Innovation, and Development team. It is NOT for new project requests. Recommend TickeCS for reporting bugs, system failures, IT incidents, or urgent technical support needs.',
    icon: 'Ticket',
    category: 'SOPORTE',
    status: 'active'
  },
  {
    id: '9',
    name: 'Kissflow',
    url: 'https://thaliavictoria.kissflow.com',
    description: 'A workflow automation platform for business process approvals.',
    aiContext: 'Kissflow automates workflows such as payment approvals, purchase requests, and client documentation processes. Cases move through predefined approval stages. Recommend Kissflow for process automation, approvals, compliance workflows, and administrative routing.',
    icon: 'Workflow',
    category: 'SOPORTE',
    status: 'active'
  },
  {
    id: '10',
    name: 'Cotizador',
    url: 'https://cotizador.costasol.com.ec',
    description: 'A quotation generation tool for the commercial team.',
    aiContext: 'Cotizador is used to generate proposals for leads and potential clients. It supports structured pricing presentation. Recommend it when users need to prepare quotes, proposals, or commercial offers.',
    icon: 'Calculator',
    category: 'VENTAS',
    status: 'active'
  },
  {
    id: '11',
    name: 'DPE',
    url: 'https://dpe.costasol.com.ec',
    description: 'A task tracking tool focused on planned completion dates.',
    aiContext: 'DPE tracks deadlines and remaining days for tasks. Users must mark completion. It is mainly used by the Projects team for urban development planning and compliance monitoring. Recommend DPE for deadline tracking, compliance schedules, and project follow-up.',
    icon: 'Clock',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '12',
    name: 'Tareas Limpieza',
    url: 'https://activity.costasol.com.ec',
    description: 'A task tracking tool for the Cleaning team.',
    aiContext: 'Tareas Limpieza registers scheduled cleaning tasks and completion validation. It ensures operational hygiene standards are met. Recommend when related to cleaning operations tracking or maintenance routines.',
    icon: 'CheckSquare',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '13',
    name: 'Avance Semanal Obra',
    url: 'https://avances.costasol.com.ec',
    description: 'A weekly construction progress tracking app.',
    aiContext: 'Inspectors record contractor task progress against predefined schedules weekly. Supports accountability and progress visibility in construction projects. Recommend for weekly progress reports and contractor performance monitoring.',
    icon: 'BarChart',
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
  // DIRECCIÓN
  { id: 'plan-estrategica', name: 'PLANIFICACIÓN ESTRATÉGICA', icon: 'Target', color: '#132F4C', typeId: 'estratégico', description: 'Dirección y futuro de la organización.' },
  { id: 'estrategia-financiera', name: 'ESTRATEGIA FINANCIERA', icon: 'DollarSign', color: '#132F4C', typeId: 'estratégico', description: 'Gestión de recursos financieros.' },
  { id: 'estrategia-marketing', name: 'ESTRATEGIA DE MARKETING', icon: 'Megaphone', color: '#132F4C', typeId: 'estratégico', description: 'Posicionamiento y marca.' },
  
  // SOPORTE
  { id: 'gestion-legal', name: 'GESTIÓN LEGAL', icon: 'Gavel', color: '#B97A7E', typeId: 'apoyo', description: 'Cumplimiento normativo y contratos.' },
  { id: 'gestion-sistemas', name: 'GESTIÓN Y MANTENIMIENTO DE SISTEMAS', icon: 'Monitor', color: '#B97A7E', typeId: 'apoyo', description: 'Soporte técnico e infraestructura.' },
  { id: 'contabilidad', name: 'CONTABILIDAD', icon: 'BookOpen', color: '#B97A7E', typeId: 'apoyo', description: 'Registro y control contable.' },
  { id: 'mantenimiento-maquinaria', name: 'MANTENIMIENTO DE MAQUINARIA', icon: 'Truck', color: '#B97A7E', typeId: 'apoyo', description: 'Cuidado de activos operativos.' },
  { id: 'credito-cobranzas', name: 'CRÉDITO Y COBRANZAS', icon: 'CreditCard', color: '#B97A7E', typeId: 'apoyo', description: 'Gestión de cartera.' },
  { id: 'administracion', name: 'ADMINISTRACIÓN', icon: 'Briefcase', color: '#B97A7E', typeId: 'apoyo', description: 'Gestión administrativa general.' },
  { id: 'mantenimiento-ciudadela', name: 'MANTENIMIENTO DE CIUDADELA', icon: 'Home', color: '#B97A7E', typeId: 'apoyo', description: 'Preservación de activos y áreas comunes.' },
  { id: 'control-interno', name: 'CONTROL INTERNO Y PROCESOS', icon: 'ShieldCheck', color: '#B97A7E', typeId: 'apoyo', description: 'Auditoría y mejora continua.' },
  
  // CADENA DE VALOR
  { id: 'ventas', name: 'VENTAS', icon: 'Handshake', color: '#AEB8A9', typeId: 'operativo', description: 'Cierre de negocios y gestión comercial.' },
  { id: 'diseno', name: 'DISEÑO', icon: 'PenTool', color: '#AEB8A9', typeId: 'operativo', description: 'Diseño arquitectónico y técnico.' },
  { id: 'presupuesto', name: 'PRESUPUESTO', icon: 'FileText', color: '#AEB8A9', typeId: 'operativo', description: 'Estimación de costos de obra.' },
  { id: 'compras', name: 'COMPRAS', icon: 'ShoppingCart', color: '#AEB8A9', typeId: 'operativo', description: 'Adquisición de materiales y servicios.' },
  { id: 'bodega', name: 'BODEGA', icon: 'Warehouse', color: '#AEB8A9', typeId: 'operativo', description: 'Control de inventarios.' },
  { id: 'construccion', name: 'CONSTRUCCIÓN', icon: 'Building', color: '#AEB8A9', typeId: 'operativo', description: 'Ejecución de obras.' },
  { id: 'fiscalizacion', name: 'FISCALIZACIÓN', icon: 'ClipboardCheck', color: '#AEB8A9', typeId: 'operativo', description: 'Supervisión técnica de obra.' },
  { id: 'servicio-cliente', name: 'SERVICIO AL CLIENTE', icon: 'Users', color: '#AEB8A9', typeId: 'operativo', description: 'Atención y soporte a clientes.' },
  { id: 'gestion-postventa', name: 'GESTIÓN POSTVENTA', icon: 'Heart', color: '#AEB8A9', typeId: 'operativo', description: 'Garantías y fidelización.' },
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
  // PLAN ESTRATEGICA
  { id: 'd1', processId: 'plan-estrategica', typeId: 'manuales', name: 'Manual de Identidad Visual Proyectos', version: 'v1.5', updateDate: '2024-03-01', responsible: 'Ana García', status: 'Vigente', url: '#' },
  { id: 'd1-2', processId: 'plan-estrategica', typeId: 'politicas', name: 'Código de Ética y Gobierno Corporativo', version: 'v2.0', updateDate: '2024-01-10', responsible: 'Directorio', status: 'Vigente', url: '#' },
  { id: 'd1-3', processId: 'plan-estrategica', typeId: 'procedimientos', name: 'Procedimiento para Planificación Anual', version: 'v1.1', updateDate: '2023-12-15', responsible: 'Gerencia General', status: 'Vigente', url: '#' },
  
  // ESTRATEGIA FINANCIERA
  { id: 'd2', processId: 'estrategia-financiera', typeId: 'politicas', name: 'Política de Tesorería', version: 'v1.0', updateDate: '2024-01-15', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  { id: 'd2-2', processId: 'estrategia-financiera', typeId: 'instructivos', name: 'Instructivo para Flujo de Caja', version: 'v1.2', updateDate: '2024-02-01', responsible: 'Contraloría', status: 'Vigente', url: '#' },
  
  // MARKETING
  { id: 'd3', processId: 'estrategia-marketing', typeId: 'procedimientos', name: 'Procedimiento de Lanzamiento de Proyecto', version: 'v1.1', updateDate: '2024-02-10', responsible: 'Elena Torres', status: 'Vigente', url: '#' },
  
  // LEGAL
  { id: 'd4', processId: 'gestion-legal', typeId: 'procedimientos', name: 'Procedimiento de Revisión de Contratos', version: 'v3.0', updateDate: '2024-02-20', responsible: 'Roberto Sánchez', status: 'Vigente', url: '#' },
  { id: 'd4-2', processId: 'gestion-legal', typeId: 'formatos', name: 'Plantilla de Contrato de Compra-Venta', version: 'v2.5', updateDate: '2024-01-20', responsible: 'Legal', status: 'Vigente', url: '#' },
  
  // SISTEMAS
  { id: 'd5', processId: 'gestion-sistemas', typeId: 'instructivos', name: 'Instructivo de Respaldo de Información', version: 'v1.0', updateDate: '2024-03-05', responsible: 'Juan Pérez', status: 'Vigente', url: '#' },
  { id: 'd5-2', processId: 'gestion-sistemas', typeId: 'procedimientos', name: 'Procedimiento de Soporte Técnico Nivel 1', version: 'v1.4', updateDate: '2024-01-10', responsible: 'TI', status: 'Vigente', url: '#' },
  { id: 'd5-3', processId: 'gestion-sistemas', typeId: 'manuales', name: 'Manual de Usuario HomiCS', version: 'v1.0', updateDate: '2024-03-15', responsible: 'Innovación', status: 'Vigente', url: '#' },
  
  // CONTABILIDAD
  { id: 'd6', processId: 'contabilidad', typeId: 'politicas', name: 'Política de Cierre Contable', version: 'v2.0', updateDate: '2024-02-28', responsible: 'María López', status: 'Vigente', url: '#' },
  
  // MAQUINARIA
  { id: 'd7', processId: 'mantenimiento-maquinaria', typeId: 'instructivos', name: 'Instructivo de Mantenimiento Preventivo', version: 'v1.2', updateDate: '2024-03-12', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  
  // COBRANZAS
  { id: 'd8', processId: 'credito-cobranzas', typeId: 'procedimientos', name: 'Procedimiento de Evaluación de Crédito', version: 'v1.0', updateDate: '2024-01-20', responsible: 'Elena Torres', status: 'Vigente', url: '#' },
  
  // ADMINISTRACION
  { id: 'd9', processId: 'administracion', typeId: 'formatos', name: 'Formato de Solicitud de Vacaciones', version: 'v1.1', updateDate: '2024-03-15', responsible: 'Ana García', status: 'Vigente', url: '#' },
  
  // CIUDADELA
  { id: 'd10', processId: 'mantenimiento-ciudadela', typeId: 'manuales', name: 'Manual de Convivencia', version: 'v1.0', updateDate: '2024-02-10', responsible: 'Roberto Sánchez', status: 'Vigente', url: '#' },
  
  // CONTROL INTERNO
  { id: 'd11', processId: 'control-interno', typeId: 'formatos', name: 'Formato de Auditoría de Procesos', version: 'v1.1', updateDate: '2024-03-15', responsible: 'Elena Torres', status: 'Vigente', url: '#' },
  { id: 'd11-2', processId: 'control-interno', typeId: 'manuales', name: 'Manual de Procesos Institucional', version: 'v1.0', updateDate: '2024-01-01', responsible: 'Control Interno', status: 'Vigente', url: '#' },
  
  // VENTAS
  { id: 'd12', processId: 'ventas', typeId: 'procedimientos', name: 'Procedimiento de Cierre de Venta', version: 'v2.1', updateDate: '2024-02-15', responsible: 'Juan Pérez', status: 'Vigente', url: '#' },
  { id: 'd12-2', processId: 'ventas', typeId: 'instructivos', name: 'Instructivo Uso de Cotizador', version: 'v1.0', updateDate: '2024-01-20', responsible: 'Comercial', status: 'Vigente', url: '#' },
  
  // DISEÑO
  { id: 'd13', processId: 'diseno', typeId: 'manuales', name: 'Manual de Estándares de Diseño', version: 'v1.0', updateDate: '2024-01-05', responsible: 'María López', status: 'Vigente', url: '#' },
  
  // PRESUPUESTO
  { id: 'd14', processId: 'presupuesto', typeId: 'formatos', name: 'Plantilla de Análisis de Costos', version: 'v1.0', updateDate: '2024-03-01', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  
  // COMPRAS
  { id: 'd15', processId: 'compras', typeId: 'politicas', name: 'Política de Selección de Proveedores', version: 'v1.2', updateDate: '2024-02-25', responsible: 'Ana García', status: 'Vigente', url: '#' },
  
  // BODEGA
  { id: 'd16', processId: 'bodega', typeId: 'instructivos', name: 'Instructivo de Toma de Inventarios', version: 'v1.0', updateDate: '2024-03-10', responsible: 'Roberto Sánchez', status: 'Vigente', url: '#' },
  
  // CONSTRUCCIÓN
  { id: 'd17', processId: 'construccion', typeId: 'instructivos', name: 'Instructivo de Seguridad en Obra', version: 'v1.2', updateDate: '2024-03-05', responsible: 'Carlos Ruiz', status: 'Vigente', url: '#' },
  { id: 'd17-2', processId: 'construccion', typeId: 'procedimientos', name: 'Procedimiento de Manejo de Materiales', version: 'v1.0', updateDate: '2024-01-15', responsible: 'Construcción', status: 'Vigente', url: '#' },
  
  // FISCALIZACIÓN
  { id: 'd18', processId: 'fiscalizacion', typeId: 'formatos', name: 'Formato de Reporte de Fiscalización', version: 'v1.0', updateDate: '2024-02-18', responsible: 'Juan Pérez', status: 'Vigente', url: '#' },
  
  // SERVICIO CLIENTE
  { id: 'd19', processId: 'servicio-cliente', typeId: 'manuales', name: 'Manual de Atención al Cliente', version: 'v1.0', updateDate: '2024-01-12', responsible: 'María López', status: 'Vigente', url: '#' },
  
  // POSTVENTA
  { id: 'd20', processId: 'gestion-postventa', typeId: 'procedimientos', name: 'Procedimiento de Gestión de Garantías', version: 'v1.0', updateDate: '2024-03-20', responsible: 'Elena Torres', status: 'Vigente', url: '#' },
];
