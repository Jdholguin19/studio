'use server';
/**
 * @fileOverview Un flujo de Genkit que sugiere la plataforma o el proceso interno de CostaSol más relevante.
 * Utiliza el contexto extendido definido por el administrador para una recomendación precisa.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { MOCK_DOCUMENTS } from '@/lib/constants';

const SuggestPlatformForTaskInputSchema = z.object({
  taskDescription: z.string().describe('La descripción de la tarea o necesidad del usuario.').max(500),
  context: z.enum(['dashboard', 'library']).default('dashboard').describe('El módulo actual donde se encuentra el usuario.'),
  platforms: z.array(z.any()).optional().describe('Lista dinámica de plataformas con contexto para la IA.')
});
export type SuggestPlatformForTaskInput = z.infer<typeof SuggestPlatformForTaskInputSchema>;

const SuggestPlatformForTaskOutputSchema = z.object({
  suggestionType: z.enum(['platform', 'process']).describe('Si la sugerencia es una plataforma o un proceso.'),
  name: z.string().describe('El nombre de la plataforma o proceso sugerido.'),
  url: z.string().describe('La URL de la plataforma o el path del proceso.'),
  description: z.string().describe('Explicación de por qué esta es la opción adecuada.'),
  category: z.string().optional().describe('La categoría del proceso si aplica.'),
  roleRelevance: z.string().describe('Por qué es relevante para el rol probable del usuario.'),
  possibleMatches: z.array(z.object({
    docName: z.string(),
    processId: z.string(),
    processName: z.string()
  })).optional().describe('Lista de documentos encontrados que coinciden con la búsqueda.')
});
export type SuggestPlatformForTaskOutput = z.infer<typeof SuggestPlatformForTaskOutputSchema>;

export async function suggestPlatformForTask(input: SuggestPlatformForTaskInput): Promise<SuggestPlatformForTaskOutput> {
  return suggestPlatformForTaskFlow(input);
}

const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  model: 'googleai/gemini-1.5-flash',
  input: {schema: SuggestPlatformForTaskInputSchema},
  output: {schema: SuggestPlatformForTaskOutputSchema},
  prompt: `Eres la Guía HomiCS, el asistente inteligente premium de CostaSol en Guayaquil.

CONTEXTO ACTUAL: {{{context}}}

LISTA DE PLATAFORMAS (Utiliza el aiContext para decidir):
{{#each platforms}}
- {{name}}: {{aiContext}} (Ubicación: {{url}}, Categoría: {{category}})
{{/each}}

REGLAS DE RECOMENDACIÓN:
1. En "dashboard": Analiza la descripción del usuario y cruza con el AI CONTEXT de las plataformas. Sé específico.
2. En "library": Actúa como buscador sobre estos documentos:
${JSON.stringify(MOCK_DOCUMENTS.map(d => ({ name: d.name, processId: d.processId })), null, 2)}

3. No inventes plataformas ni documentos que no estén en las listas.
4. Responde con tono profesional, ejecutivo y siempre en español latinoamericano (Guayaquil).

Genera la respuesta JSON.`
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
      if (!output) throw new Error('No se recibió respuesta del asistente.');
      return output;
    } catch (error: any) {
      console.error('Error en el flujo de IA:', error);
      // Fallback básico si la IA falla por cuota
      return {
        suggestionType: 'platform',
        name: 'Soporte TI',
        url: '/biblioteca/gestion-sistemas',
        description: 'Estamos experimentando una alta demanda en el asistente. Por favor, intenta de nuevo o busca manualmente en la biblioteca.',
        roleRelevance: 'Aplica para todos los usuarios durante fallas de servicio.'
      };
    }
  }
);
