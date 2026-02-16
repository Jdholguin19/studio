
'use server';
/**
 * @fileOverview Un flujo de Genkit que sugiere la plataforma o el proceso interno de CostaSol más relevante.
 * En el modo biblioteca, actúa como un buscador preciso sobre los documentos reales existentes.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { PROCESSES, MOCK_DOCUMENTS } from '@/lib/constants';

const internalPlatforms = [
  {
    name: 'PanoramiCS', 
    url: 'https://3d.costasol.com.ec', 
    description: 'Mapa virtual 3D interactivo utilizado principalmente por Ventas para mostrar proyectos de forma remota.',
    users: ['Ventas', 'Clientes']
  },
  {
    name: 'AcademiCS', 
    url: 'https://academics.costasol.com.ec', 
    description: 'Plataforma MOOC potenciada por IA para capacitación y onboarding.',
    users: ['Todos los empleados']
  },
  {
    name: 'LeadCS', 
    url: 'https://leadcs.costasol.com.ec', 
    description: 'Dashboard de gestión con KPIs para Ventas, Marketing, Servicio al Cliente y Legal.',
    users: ['Gerencia', 'Ventas', 'Marketing']
  },
  {
    name: 'MeetiCS', 
    url: 'https://meetics.costasol.com.ec', 
    description: 'Grabación de reuniones con IA. Genera resúmenes y actas sugeridas.',
    users: ['Todos los empleados']
  },
  {
    name: 'MetriCS', 
    url: 'https://metrics.costasol.com.ec', 
    description: 'Plataforma de cultura y desempeño organizacional. Incluye SGD y Rally de Estrellas.',
    users: ['Todos los empleados']
  },
  {
    name: 'PlaniCS', 
    url: 'https://planics.costasol.com.ec', 
    description: 'Sistema de gestión de tareas integrado con MetriCS y MeetiCS.',
    users: ['Todos los empleados']
  },
  {
    name: 'SinergiCS', 
    url: 'https://sinergics.costasol.com.ec/', 
    description: 'Control de avance de obra para contratistas e inspectores.',
    users: ['Contratistas', 'Inspectores']
  },
  {
    name: 'TickeCS', 
    url: 'https://tickecs.costasol.com.ec', 
    description: 'Plataforma de tickets para reportar fallas técnicas e incidentes.',
    users: ['Todos los empleados']
  },
  {
    name: 'Kissflow', 
    url: 'https://thaliavictoria.kissflow.com', 
    description: 'Automatización de flujos administrativos y aprobaciones.',
    users: ['Administración', 'Compras', 'Contabilidad']
  }
];

const SuggestPlatformForTaskInputSchema = z.object({
  taskDescription: z.string().describe('La descripción de la tarea o necesidad del usuario.').max(500),
  context: z.enum(['dashboard', 'library']).default('dashboard').describe('El módulo actual donde se encuentra el usuario.')
});
export type SuggestPlatformForTaskInput = z.infer<typeof SuggestPlatformForTaskInputSchema>;

const SuggestPlatformForTaskOutputSchema = z.object({
  suggestionType: z.enum(['platform', 'process']).describe('Si la sugerencia es una plataforma o un proceso.'),
  name: z.string().describe('El nombre de la plataforma o proceso sugerido.'),
  url: z.string().describe('La URL de la plataforma o el path del proceso (ej: /biblioteca/ventas).'),
  description: z.string().describe('Explicación de por qué esta es la opción adecuada.'),
  category: z.string().optional().describe('La categoría del proceso (Estratégico, Operativo, Apoyo) si aplica.'),
  roleRelevance: z.string().describe('Por qué es relevante para el rol probable del usuario.'),
  possibleMatches: z.array(z.object({
    docName: z.string(),
    processId: z.string(),
    processName: z.string()
  })).optional().describe('Lista de documentos encontrados que coinciden con la búsqueda si hay ambigüedad.')
});
export type SuggestPlatformForTaskOutput = z.infer<typeof SuggestPlatformForTaskOutputSchema>;

export async function suggestPlatformForTask(input: SuggestPlatformForTaskInput): Promise<SuggestPlatformForTaskOutput> {
  return suggestPlatformForTaskFlow(input);
}

const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: {schema: SuggestPlatformForTaskInputSchema},
  output: {schema: SuggestPlatformForTaskOutputSchema},
  prompt: `Eres la Guía HomiCS, el asistente inteligente de CostaSol. Tu objetivo es ayudar a los colaboradores según el contexto donde se encuentren.

CONTEXTO ACTUAL: {{{context}}}

REGLAS DE COMPORTAMIENTO:
1. Si el contexto es "dashboard": Debes recomendar una PLATAFORMA de software de la siguiente lista:
${JSON.stringify(internalPlatforms, null, 2)}
En este caso, suggestionType debe ser "platform".

2. Si el contexto es "library": Debes actuar como un buscador de DOCUMENTOS.
LISTA DE DOCUMENTOS REALES EN EL SISTEMA:
${JSON.stringify(MOCK_DOCUMENTS.map(d => ({ name: d.name, processId: d.processId })), null, 2)}

LISTA DE PROCESOS:
${JSON.stringify(PROCESSES.map(p => ({ id: p.id, name: p.name, type: p.type })), null, 2)}

INSTRUCCIONES PARA MODO LIBRARY:
- Analiza la necesidad del usuario: "{{{taskDescription}}}"
- Cruza las palabras clave con los DOCUMENTOS REALES listados arriba.
- Si encuentras UNA coincidencia clara:
    - suggestionType debe ser "process".
    - El "name" debe ser el NOMBRE DEL PROCESO donde está el documento.
    - La "url" debe ser "/biblioteca/{processId}".
    - En la "description", menciona específicamente el documento encontrado.
- Si encuentras MÚLTIPLES coincidencias:
    - Rellena el array "possibleMatches" con los documentos que coinciden.
    - Elige el más relevante para el resultado principal pero indica que hay más opciones.
- SI EL DOCUMENTO NO EXISTE en la lista proporcionada:
    - Informa que no se encontró ese documento específico en el prototipo actual.
    - No inventes ubicaciones ni redirijas a procesos vacíos.
- Identifica la categoría del proceso: Estratégico (Dirección), Operativo (Cadena de Valor) o de Apoyo (Soporte).

3. Responde siempre en español latinoamericano.
4. Sé conciso y profesional.

Genera la sugerencia en formato JSON.`
});

const suggestPlatformForTaskFlow = ai.defineFlow(
  {
    name: 'suggestPlatformForTaskFlow',
    inputSchema: SuggestPlatformForTaskInputSchema,
    outputSchema: SuggestPlatformForTaskOutputSchema
  },
  async (input) => {
    try {
      const {output} = await assistantPrompt(input);
      if (!output) {
        throw new Error('No se recibió respuesta del asistente.');
      }
      return output;
    } catch (error: any) {
      console.error('Error en el flujo de IA:', error);
      throw error;
    }
  }
);
