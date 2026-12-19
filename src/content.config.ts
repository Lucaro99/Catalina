// Define qué datos lleva cada proyecto (los archivos .md de src/content/proyectos).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      cliente: z.string(),
      anio: z.string(),
      categoria: z.string(),
      rol: z.string(),
      duracion: z.string().optional(),
      frase: z.string(),              // 1 línea para tarjetas y portada del caso
      orden: z.number(),              // orden en el home
      color: z.string().default('#f3e6f1'), // color de fondo de la tarjeta
      portada: image(),
      url: z.string().optional(),
      herramientas: z.array(z.string()).default([]),
      tipografias: z.array(z.string()).default([]),
      paleta: z.array(z.object({ hex: z.string(), nombre: z.string().optional() })).default([]),
      metricas: z.array(z.object({ valor: z.string(), texto: z.string() })).default([]),
      antes: image().optional(),      // comparación antes / después
      despues: image().optional(),
      galeria: z
        .array(
          z.object({
            img: image(),
            tipo: z.enum(['web', 'movil', 'imagen']).default('imagen'),
            ancho: z.enum(['completo', 'mitad', 'tercio']).default('completo'),
            texto: z.string().optional(),
          }),
        )
        .default([]),
      // Videos (reels, historias): el archivo va en public/videos y aquí se escribe '/videos/nombre.mp4'
      videos: z.array(z.object({ src: z.string(), texto: z.string().optional() })).default([]),
    }),
});

export const collections = { proyectos };
