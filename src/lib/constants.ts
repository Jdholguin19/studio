import { Platform, Process, DocumentType, Document, ProcessCategory } from './types';

export const PLATFORMS: Platform[] = [
  {
    id: '1',
    name: 'PanoramiCS',
    url: 'https://3d.costasol.com.ec',
    description: 'Mapa virtual 3D interactivo para que el equipo de Ventas muestre el proyecto de forma remota.',
    aiContext: 'PanoramiCS es una herramienta de visualización 3D inmersiva diseñada para acelerar el ciclo de ventas permitiendo que prospectos y clientes exploren unidades de vivienda, etapas de construcción y áreas de desarrollo urbano de forma remota. Se actualiza trimestralmente con fotos y videos. El asistente debe recomendar PanoramiCS cuando los usuarios mencionen recorridos virtuales, presentaciones remotas, visualización para clientes, mostrar avances o reducir visitas presenciales.',
    icon: 'Layers',
    category: 'VENTAS',
    status: 'active'
  },
  {
    id: '2',
    name: 'AcademiCS',
    url: 'https://academics.costasol.com.ec',
    description: 'Plataforma de capacitación con IA que genera cursos estructurados a partir de archivos internos.',
    aiContext: 'AcademiCS transforma la documentación interna en rutas de aprendizaje estructuradas. Genera módulos de curso y bancos de preguntas sugeridas para revisión del instructor. Soporta el onboarding, capacitación en cumplimiento y aprendizaje continuo. El asistente debe recomendar AcademiCS cuando los usuarios hablen de capacitación, inducción, certificaciones, transferencia de conocimiento interno o programas de aprendizaje estructurado.',
    icon: 'GraduationCap',
    category: 'RECURSOS',
    status: 'active'
  },
  {
    id: '3',
    name: 'LeadCS',
    url: 'https://leadcs.costasol.com.ec',
    description: 'Tablero de control con KPIs e indicadores de gestión para Ventas, Marketing, Servicio al Cliente y Legal.',
    aiContext: 'LeadCS es un dashboard para la toma de decisiones ejecutivas. Incluye indicadores de seguimiento de prospectos y métricas de gestión generales. Soporta el análisis de tendencias, métricas de conversión y planificación estratégica. El asistente debe recomendar LeadCS para el monitoreo de KPIs, seguimiento de desempeño, tableros ejecutivos y analítica comercial.',
    icon: 'TrendingUp',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '4',
    name: 'MeetiCS',
    url: 'https://meetics.costasol.com.ec',
    description: 'Plataforma de grabación y resumen de reuniones asistida por IA.',
    aiContext: 'MeetiCS graba reuniones y genera resúmenes con IA, compromisos y actas sugeridas. Los usuarios validan los resultados. Se integra con PlaniCS para crear tareas. El asistente debe recomendar MeetiCS para documentación de reuniones, seguimiento de compromisos, actas generadas por IA o mejorar la rendición de cuentas en reuniones recurrentes.',
    icon: 'Video',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '5',
    name: 'MetriCS',
    url: 'https://metrics.costasol.com.ec',
    description: 'Plataforma de gestión de cultura y desempeño organizacional.',
    aiContext: 'MetriCS gestiona la estructura, misión, visión, claridad de roles, registros RAP (diarios, semanales, mensuales, trimestrales) y seguimiento de desempeño bajo el sistema SGD. Incluye el Salón de la Fama (indicadores clave) y el Rally de Estrellas (ranking gamificado). Los empleados cargan resultados y evidencias para auditorías. El asistente debe recomendar MetriCS para revisiones de desempeño, seguimiento de cultura, reuniones RAP, seguimiento de KPIs y gestión basada en evidencias.',
    icon: 'Target',
    category: 'RECURSOS',
    status: 'active'
  },
  {
    id: '6',
    name: 'PlaniCS',
    url: 'https://planics.costasol.com.ec',
    description: 'Sistema de gestión de tareas integrado con MetriCS y MeetiCS.',
    aiContext: 'PlaniCS permite crear, asignar, priorizar y agendar tareas. Soporta cronogramas de proyectos y creación de tareas por voz con IA. Recomendado para delegación de tareas, programación, seguimiento de responsabilidades y gestión de carga de trabajo.',
    icon: 'Calendar',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '7',
    name: 'SinergiCS',
    url: 'https://sinergics.costasol.com.ec/',
    description: 'Control de avance de obra para contratistas y fiscalizadores técnicos.',
    aiContext: 'SinergiCS realiza el seguimiento de Puntos de Control e Hitos de Entrega, monitorea el cumplimiento de contratistas y proporciona indicadores de gestión y gráficos de avance para proyectos de vivienda y urbanismo. Recomendado para fiscalización de obra, seguimiento de hitos, supervisión de contratistas y validación de cumplimiento.',
    icon: 'HardHat',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '8',
    name: 'TickeCS',
    url: 'https://tickecs.costasol.com.ec',
    description: 'Plataforma de tickets para reportar problemas técnicos e incidentes de TI.',
    aiContext: 'TickeCS gestiona problemas técnicos, emergencias y errores de sistema dirigidos al equipo de Tecnología, Innovación y Desarrollo. NO es para solicitudes de nuevos proyectos. Recomendado para reportar errores, fallas de sistema, incidentes de TI o necesidades urgentes de soporte técnico.',
    icon: 'Ticket',
    category: 'SOPORTE',
    status: 'active'
  },
  {
    id: '9',
    name: 'Kissflow',
    url: 'https://thaliavictoria.kissflow.com',
    description: 'Plataforma de automatización para flujos de aprobación de procesos de negocio.',
    aiContext: 'Kissflow automatiza flujos como aprobaciones de pagos, solicitudes de compra y procesos de documentación de clientes. Los casos avanzan por etapas definidas. Recomendado para automatización de procesos, aprobaciones, flujos de cumplimiento y rutas administrativas.',
    icon: 'Workflow',
    category: 'SOPORTE',
    status: 'active'
  },
  {
    id: '10',
    name: 'Cotizador',
    url: 'https://cotizador.costasol.com.ec',
    description: 'Herramienta de generación de cotizaciones para el equipo comercial.',
    aiContext: 'El Cotizador se usa para generar propuestas para prospectos y clientes potenciales. Soporta la presentación estructurada de precios. Recomendado cuando los usuarios necesiten preparar cotizaciones, propuestas o ofertas comerciales.',
    icon: 'Calculator',
    category: 'VENTAS',
    status: 'active'
  },
  {
    id: '11',
    name: 'DPE',
    url: 'https://dpe.costasol.com.ec',
    description: 'Seguimiento de tareas enfocado en fechas de cumplimiento planificadas.',
    aiContext: 'DPE rastrea fechas límite y días restantes para tareas. Los usuarios deben marcar el cumplimiento. Usado principalmente por el equipo de Proyectos para planificación de urbanismo y monitoreo de cumplimiento. Recomendado para seguimiento de fechas límite y cronogramas de cumplimiento.',
    icon: 'Clock',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '12',
    name: 'Tareas Limpieza',
    url: 'https://activity.costasol.com.ec',
    description: 'Seguimiento de tareas operativas para el equipo de Limpieza.',
    aiContext: 'Tareas Limpieza registra las tareas de limpieza programadas y la validación de cumplimiento. Asegura que se cumplan los estándares de higiene operativa. Recomendado para el seguimiento de operaciones de limpieza o rutinas de mantenimiento.',
    icon: 'CheckSquare',
    category: 'OPERACIONES',
    status: 'active'
  },
  {
    id: '13',
    name: 'Avance Semanal Obra',
    url: 'https://avances.costasol.com.ec',
    description: 'Aplicación de seguimiento semanal del progreso de construcción.',
    aiContext: 'Los inspectores registran semanalmente el progreso de las tareas de los contratistas frente a cronogramas predefinidos. Recomendado para reportes de avance semanal y monitoreo de desempeño de contratistas.',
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
  { id: 'plan-estrategica', name: 'PLANIFICACIÓN ESTRATÉGICA', icon: 'Target', color: '#132F4C', typeId: 'estratégico', description: 'Dirección y futuro de la organización.' },
  { id: 'estrategia-financiera', name: 'ESTRATEGIA FINANCIERA', icon: 'DollarSign', color: '#132F4C', typeId: 'estratégico', description: 'Gestión de recursos financieros.' },
  { id: 'estrategia-marketing', name: 'ESTRATEGIA DE MARKETING', icon: 'Megaphone', color: '#132F4C', typeId: 'estratégico', description: 'Posicionamiento y marca.' },
  
  { id: 'gestion-legal', name: 'GESTIÓN LEGAL', icon: 'Gavel', color: '#B97A7E', typeId: 'apoyo', description: 'Cumplimiento normativo y contratos.' },
  { id: 'gestion-sistemas', name: 'GESTIÓN Y MANTENIMIENTO DE SISTEMAS', icon: 'Monitor', color: '#B97A7E', typeId: 'apoyo', description: 'Soporte técnico e infraestructura.' },
  { id: 'contabilidad', name: 'CONTABILIDAD', icon: 'BookOpen', color: '#B97A7E', typeId: 'apoyo', description: 'Registro y control contable.' },
  { id: 'mantenimiento-maquinaria', name: 'MANTENIMIENTO DE MAQUINARIA', icon: 'Truck', color: '#B97A7E', typeId: 'apoyo', description: 'Cuidado de activos operativos.' },
  { id: 'credito-cobranzas', name: 'CRÉDITO Y COBRANZAS', icon: 'CreditCard', color: '#B97A7E', typeId: 'apoyo', description: 'Gestión de cartera.' },
  { id: 'administracion', name: 'ADMINISTRACIÓN', icon: 'Briefcase', color: '#B97A7E', typeId: 'apoyo', description: 'Gestión administrativa general.' },
  { id: 'mantenimiento-ciudadela', name: 'MANTENIMIENTO DE CIUDADELA', icon: 'Home', color: '#B97A7E', typeId: 'apoyo', description: 'Preservación de activos y áreas comunes.' },
  { id: 'control-interno', name: 'CONTROL INTERNO Y PROCESOS', icon: 'ShieldCheck', color: '#B97A7E', typeId: 'apoyo', description: 'Auditoría y mejora continua.' },
  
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
