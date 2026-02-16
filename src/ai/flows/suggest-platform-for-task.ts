'use server';
/**
 * @fileOverview A Genkit flow that suggests the most relevant internal Costasol platform based on a user's task description.
 *
 * - suggestPlatformForTask - A function that handles the platform suggestion process.
 * - SuggestPlatformForTaskInput - The input type for the suggestPlatformForTask function.
 * - SuggestPlatformForTaskOutput - The return type for the suggestPlatformForTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const internalPlatforms = [
  {
    name: 'PanoramiCS', 
    url: 'https://3d.costasol.com.ec', 
    description: 'Mapa virtual 3D interactivo utilizado principalmente por Ventas para mostrar proyectos de forma remota. Ayuda a reducir el ciclo de ventas permitiendo explorar etapas y unidades no accesibles físicamente.',
    users: ['Ventas', 'Clientes'],
    valueProp: 'Visualización remota y reducción de ciclo de ventas.',
    integrations: []
  },
  {
    name: 'AcademiCS', 
    url: 'https://academics.costasol.com.ec', 
    description: 'Plataforma MOOC potenciada por IA que genera cursos estructurados a partir de archivos subidos. Se usa para onboarding y rutas de aprendizaje.',
    users: ['Todos los empleados', 'Instructores'],
    valueProp: 'Capacitación ágil y gestión del conocimiento interno.',
    integrations: []
  },
  {
    name: 'LeadCS', 
    url: 'https://leadcs.costasol.com.ec', 
    description: 'Dashboard de gestión con KPIs, gráficos y tendencias para Ventas, Marketing, Servicio al Cliente y Legal. Soporta la toma de decisiones ejecutivas.',
    users: ['Ventas', 'Marketing', 'Servicio al Cliente', 'Legal', 'Gerencia'],
    valueProp: 'Visibilidad de indicadores de rendimiento y toma de decisiones basada en datos.',
    integrations: []
  },
  {
    name: 'MeetiCS', 
    url: 'https://meetics.costasol.com.ec', 
    description: 'Grabación de reuniones con asistencia de IA. Genera resúmenes, actas sugeridas, compromisos y tareas.',
    users: ['Todos los empleados'],
    valueProp: 'Automatización de actas y seguimiento de compromisos.',
    integrations: ['PlaniCS']
  },
  {
    name: 'MetriCS', 
    url: 'https://metrtics.costasol.com.ec', 
    description: 'Plataforma de cultura y desempeño organizacional. Incluye estructura, misión/visión, SGD, reuniones RAP y el Rally de Estrellas.',
    users: ['Todos los empleados'],
    valueProp: 'Alineación cultural y seguimiento de metas individuales y colectivas.',
    integrations: ['PlaniCS']
  },
  {
    name: 'PlaniCS', 
    url: 'https://planics.costasol.com.ec', 
    description: 'Sistema de gestión de tareas integrado con MetriCS y MeetiCS. Soporta creación por voz y asignación inteligente.',
    users: ['Todos los empleados'],
    valueProp: 'Productividad y ejecución de proyectos.',
    integrations: ['MetriCS', 'MeetiCS']
  },
  {
    name: 'SinergiCS', 
    url: 'https://sinergics.costasol.ec', 
    description: 'Control de avance de obra para contratistas, inspectores y fiscalizadores. Rastrea Puntos de Control e Hitos de Entrega.',
    users: ['Contratistas', 'Inspectores', 'Auditores Técnicos'],
    valueProp: 'Control de calidad y cumplimiento de contratistas.',
    integrations: []
  },
  {
    name: 'TickeCS', 
    url: 'https://tickecs.costasol.com.ec', 
    description: 'Plataforma de tickets para reportar fallas técnicas e incidentes al equipo de Tecnología. No es para nuevos proyectos.',
    users: ['Todos los empleados'],
    valueProp: 'Soporte técnico y resolución de incidentes.',
    integrations: []
  },
  {
    name: 'Kissflow', 
    url: 'https://thaliavictoria.kissflow.com', 
    description: 'Automatización de flujos: solicitudes de pago, aprobaciones de compras y gestión documental.',
    users: ['Administración', 'Compras', 'Contabilidad'],
    valueProp: 'Estandarización y agilidad en procesos administrativos.',
    integrations: []
  },
  {
    name: 'Cotizador', 
    url: 'https://cotizador.costasol.com.ec', 
    description: 'Generación de proformas para prospectos por parte del equipo comercial.',
    users: ['Ventas'],
    valueProp: 'Agilidad en la entrega de propuestas comerciales.',
    integrations: []
  },
  {
    name: 'DPE', 
    url: 'https://dpe.costasol.com.ec', 
    description: 'Seguimiento de tareas enfocado en fechas de cumplimiento. Muy usado por el equipo de Proyectos para urbanismo.',
    users: ['Proyectos', 'Ingeniería'],
    valueProp: 'Cumplimiento de cronogramas de planificación.',
    integrations: []
  },
  {
    name: 'Tareas Limpieza', 
    url: 'https://activity.costasol.com.ec', 
    description: 'Registro de tareas específicamente para el equipo de Limpieza y mantenimiento.',
    users: ['Limpieza'],
    valueProp: 'Control operativo de servicios generales.',
    integrations: []
  },
  {
    name: 'Avance Semanal Obra', 
    url: 'https://avances.costasol.com.ec', 
    description: 'Registro de avance de contratistas frente a cronogramas para inspectores de campo.',
    users: ['Inspectores de Obra'],
    valueProp: 'Visibilidad semanal del progreso físico de las obras.',
    integrations: []
  },
  {
    name: 'Biblioteca de Procesos', 
    url: '/biblioteca', 
    description: 'Acceso a la documentación oficial, manuales y procedimientos de CostaSol.',
    users: ['Todos los empleados'],
    valueProp: 'Cumplimiento normativo y consulta de procesos.',
    integrations: []
  }
];

const SuggestPlatformForTaskInputSchema = z.object({
  taskDescription: z.string().describe('The user\'s task or need in natural language.').max(500)
});
export type SuggestPlatformForTaskInput = z.infer<typeof SuggestPlatformForTaskInputSchema>;

const SuggestPlatformForTaskOutputSchema = z.object({
  platformName: z.string().describe('The name of the suggested internal platform.'),
  platformUrl: z.string().describe('The URL or internal path of the suggested platform.'),
  description: z.string().describe('A brief explanation in Spanish of why this platform is suitable.'),
  roleRelevance: z.string().describe('Why this is particularly relevant for the user\'s likely role or department.'),
  integrationContext: z.string().optional().describe('How this platform connects with others like MeetiCS, PlaniCS, or MetriCS.')
});
export type SuggestPlatformForTaskOutput = z.infer<typeof SuggestPlatformForTaskOutputSchema>;

export async function suggestPlatformForTask(input: SuggestPlatformForTaskInput): Promise<SuggestPlatformForTaskOutput> {
  return suggestPlatformForTaskFlow(input);
}

const platformPrompt = ai.definePrompt({
  name: 'suggestPlatformPrompt',
  input: {schema: SuggestPlatformForTaskInputSchema},
  output: {schema: SuggestPlatformForTaskOutputSchema},
  prompt: `Eres el asistente inteligente de CostaSol. Tu objetivo es recomendar la plataforma interna más adecuada basándote en la necesidad del colaborador.
Debes responder exclusivamente en español.

Conoce a fondo estas plataformas:
${JSON.stringify(internalPlatforms, null, 2)}

Consideraciones importantes:
1. Si el usuario habla de tareas y reuniones, menciona la integración entre MeetiCS (minutas), PlaniCS (tareas) y MetriCS (desempeño).
2. Si el usuario es de Ventas, PanoramiCS o Cotizador son clave.
3. Si el usuario es de Obra/Construcción, SinergiCS o Avance Semanal Obra son ideales.
4. Si el usuario tiene un problema técnico, dirígelo a TickeCS (pero aclara que no es para pedir nuevos desarrollos).
5. Explica el beneficio específico para el ROL que probablemente desempeñe el usuario según su consulta.

La necesidad del usuario es: "{{{taskDescription}}}"

Por favor, proporciona tu sugerencia en formato JSON siguiendo el esquema de salida.`
});

const suggestPlatformForTaskFlow = ai.defineFlow(
  {
    name: 'suggestPlatformForTaskFlow',
    inputSchema: SuggestPlatformForTaskInputSchema,
    outputSchema: SuggestPlatformForTaskOutputSchema
  },
  async (input) => {
    const {output} = await platformPrompt(input);
    if (!output) {
      throw new Error('No output received from the platform suggestion prompt.');
    }
    return output;
  }
);