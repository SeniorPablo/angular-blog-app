/**
 * post.service.ts - Servicio que provee los datos de los posts
 * Ubicación: src/app/services/post.service.ts
 *
 * ¿QUÉ ES UN SERVICIO EN ANGULAR?
 *
 * Un servicio es una clase que contiene lógica de negocio,
 * datos o funcionalidades que se comparten entre componentes.
 *
 * En React, el equivalente más cercano es un CUSTOM HOOK:
 *
 *   // React - Custom Hook
 *   function usePosts() {
 *     const [posts, setPosts] = useState<Post[]>([]);
 *
 *     const getAll = () => { ... };
 *     const getById = (id: number) => { ... };
 *
 *     return { posts, getAll, getById };
 *   }
 *
 *   // Uso en componente:
 *   const { posts, getById } = usePosts();
 *
 * En Angular:
 *
 *   // Servicio
 *   @Injectable({ providedIn: 'root' })
 *   class PostService {
 *     getAll() { ... }
 *     getById(id: number) { ... }
 *   }
 *
 *   // Uso en componente:
 *   postService = inject(PostService);
 *
 * DIFERENCIA FUNDAMENTAL:
 *
 * En React, cada componente que usa usePosts() crea su propia
 * instancia del hook. Si 3 componentes lo usan, hay 3 estados
 * independientes (a menos que uses Context).
 *
 * En Angular con providedIn: 'root', hay UNA SOLA instancia
 * del servicio para TODA la app (Singleton). Todos los
 * componentes comparten la misma instancia automáticamente.
 *
 * Es como si React tuviera un Context global automático
 * para cada servicio, sin necesidad de crear el Context,
 * el Provider ni el useContext. Angular lo hace todo por ti.
 */

import { Injectable } from '@angular/core';
import { Post } from '../models/post.model';

/**
 * @Injectable - Decorador que marca esta clase como un servicio.
 *
 * providedIn: 'root' significa:
 * - Angular crea UNA instancia de este servicio (Singleton)
 * - Está disponible en TODA la app sin registrarlo en ningún módulo
 * - Se crea automáticamente la primera vez que alguien lo necesita
 *
 * Comparación con React:
 *
 *   Angular: @Injectable({ providedIn: 'root' })
 *   React:   const PostContext = createContext<PostService>(...)
 *            + <PostContext.Provider> en App.tsx
 *            + useContext(PostContext) en cada componente
 *
 * Angular hace en 1 línea lo que React necesita 3 pasos.
 */
@Injectable({
  providedIn: 'root'
})
export class PostService {

  /**
   * Datos simulados de los posts.
   *
   * En una app real, estos datos vendrían de una API HTTP.
   * Por ahora usamos datos estáticos para enfocarnos
   * en el routing sin complicarnos con llamadas HTTP.
   *
   * En el Proyecto 3 (State Management) veremos
   * cómo integrar con APIs reales.
   *
   * "private readonly" asegura que:
   * - private: solo este servicio puede acceder a los datos
   * - readonly: no se pueden reasignar después de inicializar
   */
  private readonly posts: Post[] = [
    {
      id: 1,
      title: 'Entendiendo Signals en Angular',
      excerpt: 'Los Signals son la nueva forma reactiva de manejar estado en Angular.',
      content: `Los Signals fueron introducidos en Angular 16 y se han convertido en 
        la forma recomendada de manejar estado reactivo. Un Signal es un wrapper 
        alrededor de un valor que notifica a los consumidores cuando ese valor cambia.
        
        A diferencia de Zone.js que detectaba cambios automáticamente revisando todo 
        el árbol de componentes, los Signals son precisos: solo actualizan los 
        componentes que realmente dependen del valor que cambió.
        
        Si vienes de React, piensa en Signals como useState() pero sin necesidad 
        de re-renderizar todo el componente. Solo se actualiza el binding específico 
        en el template que usa ese Signal.`,
      author: 'Ana García',
      date: '2025-01-15',
      imageUrl: 'https://picsum.photos/seed/angular1/800/400'
    },
    {
      id: 2,
      title: 'De React a Angular: Guía práctica',
      excerpt: 'Todo lo que necesitas saber para hacer la transición de React a Angular.',
      content: `Si vienes de React, Angular puede parecer muy diferente al principio. 
        Pero debajo de la superficie, los conceptos son sorprendentemente similares.
        
        Los componentes funcionales de React se mapean a clases de Angular. 
        useState se convierte en signal(). useMemo en computed(). useRef en viewChild().
        Los props se llaman inputs y los callbacks se llaman outputs.
        
        La mayor diferencia es la inyección de dependencias: en Angular, los servicios 
        se comparten automáticamente sin necesidad de Context ni prop drilling.`,
      author: 'Carlos López',
      date: '2025-02-20',
      imageUrl: 'https://picsum.photos/seed/angular2/800/400'
    },
    {
      id: 3,
      title: 'Angular Router: Navegación SPA',
      excerpt: 'Cómo implementar navegación entre páginas sin recargar el navegador.',
      content: `El Router de Angular permite crear aplicaciones de una sola página (SPA) 
        donde la navegación ocurre sin recargar el navegador.
        
        A diferencia de React Router que se configura con JSX (<Route path="/" element={<Home/>}/>), 
        Angular Router se configura con un array de objetos que definen path y component.
        
        Angular Router incluye features avanzadas como lazy loading de rutas, 
        guards para proteger páginas, resolvers para pre-cargar datos, 
        y animaciones de transición entre rutas.`,
      author: 'María Torres',
      date: '2025-03-10',
      imageUrl: 'https://picsum.photos/seed/angular3/800/400'
    },
    {
      id: 4,
      title: 'State Management con NgRx',
      excerpt: 'Manejando estado global en Angular con NgRx, el equivalente a Redux.',
      content: `NgRx es la librería de state management más popular en Angular. 
        Si conoces Redux, NgRx te resultará muy familiar: actions, reducers, 
        selectors y effects.
        
        Sin embargo, con la llegada de Signals en Angular, muchas apps ya no necesitan 
        NgRx para manejar estado. Los Signals combinados con servicios inyectables 
        cubren la mayoría de casos de uso.
        
        NgRx sigue siendo útil para apps muy grandes con flujos de datos complejos 
        donde necesitas un historial de acciones, time-travel debugging, 
        o efectos secundarios sofisticados.`,
      author: 'Pedro Ramírez',
      date: '2025-04-05',
      imageUrl: 'https://picsum.photos/seed/angular4/800/400'
    }
  ];

  /**
   * Retorna todos los posts.
   *
   * React hook equivalente:
   *   const { posts } = usePosts();
   *
   * Angular:
   *   posts = this.postService.getAll();
   */
  getAll(): Post[] {
    return this.posts;
  }

  /**
   * Busca un post por su ID.
   * Retorna undefined si no lo encuentra.
   *
   * React hook equivalente:
   *   const { getById } = usePosts();
   *   const post = getById(1);
   *
   * Angular:
   *   const post = this.postService.getById(1);
   */
  getById(id: number): Post | undefined {
    return this.posts.find(post => post.id === id);
  }
}