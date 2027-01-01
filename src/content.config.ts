import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { conceptSchema, conceptsLoader } from '@computer-science-practice/toolkit/concepts';
import {
	exerciseSchema,
	exercisesLoader,
	topicSchema,
	topicsLoader,
} from '@computer-science-practice/toolkit/exercises';
import { hciExercises } from '@computer-science-practice/toolkit/hci';
import { diagramSchema } from '@computer-science-practice/toolkit/figures/uml';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Fichas de concepto: un YAML por concepto en src/content/conceptos/.
	conceptos: defineCollection({ loader: conceptsLoader(), schema: conceptSchema }),
	// Ejercicios: un YAML por ejercicio en src/content/ejercicios/<tema>/. Además de los tipos comunes, encontrar los fallos de una pantalla, clasificar, ordenar y justificar por escrito.
	ejercicios: defineCollection({ loader: exercisesLoader(), schema: exerciseSchema(hciExercises) }),
	// Configuración de cada tema (cuántos ejercicios de cada nivel se sortean): src/content/temas/.
	temas: defineCollection({ loader: topicsLoader(), schema: topicSchema }),
	// Figuras del temario (pantallas, recorridos y mapas de navegación): un YAML por diagrama en src/content/diagramas/<tema>/.
	diagramas: defineCollection({ loader: glob({ pattern: '**/*.yaml', base: './src/content/diagramas' }), schema: diagramSchema }),
};
