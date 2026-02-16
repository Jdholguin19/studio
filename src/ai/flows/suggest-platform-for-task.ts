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
  {name: 'PanoramiCS', url: 'https://3d.costasol.com.ec', description: 'Plataforma para visualización 3D y tours virtuales de propiedades.'},
  {name: 'AcademiCS', url: 'https://academics.costasol.com.ec', description: 'Plataforma de formación y capacitación para empleados.'},
  {name: 'LeadCS', url: 'https://leadcs.costasol.com.ec', description: 'Sistema de gestión de leads y oportunidades de venta.'},
  {name: 'MeetiCS', url: 'https://meetics.costasol.com.ec', description: 'Herramienta para programar y gestionar reuniones internas.'},
  {name: 'MetriCS', url: 'https://metrtics.costasol.com.ec', description: 'Panel de control con métricas y análisis de rendimiento.'},
  {name: 'PlaniCS', url: 'https://planics.costasol.com.ec', description: 'Herramienta de planificación y gestión de proyectos.'},
  {name: 'SinergiCS', url: 'https://sinergics.costasol.ec', description: 'Plataforma de colaboración y comunicación interna.'},
  {name: 'TickeCS', url: 'https://tickecs.costasol.com.ec', description: 'Sistema de gestión de tickets y soporte técnico.'},
  {name: 'Kissflow', url: 'https://thaliavictoria.kissflow.com', description: 'Plataforma para la automatización de flujos de trabajo y procesos de negocio.'},
  {name: 'Cotizador', url: 'https://cotizador.costasol.com.ec', description: 'Herramienta para generar cotizaciones de proyectos y servicios.'},
  {name: 'DPE', url: 'https://dpe.costasol.com.ec', description: 'Plataforma para la gestión de Documentos Personales de Empleados.'},
  {name: 'Tareas Limpieza', url: 'https://activity.costasol.com.ec', description: 'Aplicación para asignar y controlar tareas de limpieza y mantenimiento.'},
  {name: 'Avance Semanal Obra', url: 'https://avances.costasol.com.ec', description: 'Herramienta para el seguimiento y reporte de avances semanales de obras.'},
  {name: 'Biblioteca de Procesos', url: '/biblioteca-de-procesos', description: 'Módulo interno para acceder a la documentación de procesos, procedimientos, manuales, etc.'}
];

const SuggestPlatformForTaskInputSchema = z.object({
  taskDescription: z.string().describe('The user\'s task or need in natural language.').max(500)
});
export type SuggestPlatformForTaskInput = z.infer<typeof SuggestPlatformForTaskInputSchema>;

const SuggestPlatformForTaskOutputSchema = z.object({
  platformName: z.string().describe('The name of the suggested internal platform (e.g., "PanoramiCS", "Biblioteca de Procesos").'),
  platformUrl: z.string().describe('The URL (e.g., "https://example.com") or internal path (e.g., "/biblioteca-de-procesos") of the suggested platform.'),
  description: z.string().describe('A brief explanation in Spanish of why this platform is suitable for the user\'s task.')
});
export type SuggestPlatformForTaskOutput = z.infer<typeof SuggestPlatformForTaskOutputSchema>;

export async function suggestPlatformForTask(input: SuggestPlatformForTaskInput): Promise<SuggestPlatformForTaskOutput> {
  return suggestPlatformForTaskFlow(input);
}

const platformPrompt = ai.definePrompt({
  name: 'suggestPlatformPrompt',
  input: {schema: SuggestPlatformForTaskInputSchema},
  output: {schema: SuggestPlatformForTaskOutputSchema},
  prompt: `You are an intelligent assistant for Costasol employees. Your task is to recommend the single most relevant internal platform based on a user's task or need.\nYou must respond exclusively in Spanish. Provide the platform's name, its URL, and a brief justification for the suggestion.\n\nHere is a list of all available internal platforms at Costasol, including their names, URLs, and descriptions, in JSON format:\n${JSON.stringify(internalPlatforms, null, 2)}\n\nThe user's task or need is: "{{{taskDescription}}}"\n\nPlease provide your suggestion in JSON format, adhering to the specified output schema.`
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
