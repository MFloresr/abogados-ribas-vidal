// Esquemas del contenido. Cada colección equivale a un tipo de documento del CMS (Sanity):
// áreas de práctica, situaciones de la guía de primera consulta, plazos, equipo, preguntas y notas jurídicas.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const areas = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/areas' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      resumen: z.string(),
      queHacemos: z.array(z.string()),
      cuandoAcudir: z.array(z.string()),
      documentos: z.array(z.string()),
      plazos: z.array(z.string()),
      honorarios: z.array(z.object({ concepto: z.string(), desde: z.number(), incluye: z.string() })),
      foto: image(),
      fotoAlt: z.string(),
      orden: z.number(),
    }),
});

// Situaciones para la guía «¿Qué necesito?». prisa: si hay un plazo legal corto.
const situaciones = defineCollection({
  loader: file('src/content/datos/situaciones.json'),
  schema: z.object({
    texto: z.string(),
    area: z.string(),
    prisa: z.boolean(),
    aviso: z.string(),
    documentos: z.array(z.string()),
    siguiente: z.string(),
  }),
});

// Plazos legales para la calculadora. tipo: habiles = días hábiles (lunes a viernes), meses o anos.
const plazos = defineCollection({
  loader: file('src/content/datos/plazos.json'),
  schema: z.object({
    nombre: z.string(),
    desde: z.string(), // qué fecha hay que indicar
    cantidad: z.number(),
    unidad: z.enum(['habiles', 'meses', 'anos']),
    norma: z.string(),
    nota: z.string(),
  }),
});

const equipo = defineCollection({
  loader: file('src/content/datos/equipo.json'),
  schema: z.object({ nombre: z.string(), cargo: z.string(), areas: z.string(), texto: z.string(), colegiado: z.string(), idiomas: z.string() }),
});

const preguntas = defineCollection({
  loader: file('src/content/datos/preguntas.json'),
  schema: z.object({ tema: z.enum(['consulta', 'honorarios', 'general']), pregunta: z.string(), respuesta: z.string() }),
});

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({ titulo: z.string(), resumen: z.string(), fecha: z.coerce.date(), categoria: z.string(), foto: image(), fotoAlt: z.string(), minutos: z.number() }),
});

export const collections = { areas, situaciones, plazos, equipo, preguntas, notas };
