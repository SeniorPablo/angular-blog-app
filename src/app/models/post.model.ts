/**
 * post.model.ts - Interface del modelo Post
 * Ubicación: src/app/models/post.model.ts
 *
 * Define la estructura de un post del blog.
 * Es TypeScript puro, igual que en React.
 *
 * En React tendrías esto en:
 *   src/types/post.ts
 *   o src/interfaces/post.ts
 *
 * La convención Angular es usar el sufijo .model.ts
 */

export interface Post {
  id: number;
  title: string;
  excerpt: string;    // Resumen corto para la lista
  content: string;    // Contenido completo para el detalle
  author: string;
  date: string;
  imageUrl: string;
}