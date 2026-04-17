/**
 * post-list.ts - Página que muestra la lista de posts
 * Ubicación: src/app/pages/post-list/post-list.ts
 *
 * Este componente demuestra cómo un componente CONSUME un servicio.
 * Es donde verás inject() en acción, el equivalente a usar
 * un custom hook en React.
 *
 * EN REACT:
 *
 *   function PostList() {
 *     const { posts } = usePosts();          // custom hook
 *     const navigate = useNavigate();         // hook de navegación
 *
 *     return (
 *       <div>
 *         {posts.map(post => (
 *           <div key={post.id} onClick={() => navigate(`/posts/${post.id}`)}>
 *             <h2>{post.title}</h2>
 *             <p>{post.excerpt}</p>
 *           </div>
 *         ))}
 *       </div>
 *     );
 *   }
 *
 * EN ANGULAR:
 *
 *   class PostList {
 *     postService = inject(PostService);      // inyección
 *     posts = this.postService.getAll();      // usar el servicio
 *   }
 *
 * La diferencia: en React usas hooks, en Angular usas inject().
 * Pero ambos hacen lo mismo: obtener funcionalidad externa
 * dentro de un componente.
 */

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  /**
   * imports: [RouterLink]
   *
   * Necesitamos RouterLink para los enlaces a cada post.
   * Cada post tendrá un link a /posts/:id
   */
  imports: [RouterLink],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css'
})
export class PostList {

  /**
   * ============================================
   * INYECCIÓN DEL SERVICIO
   * ============================================
   *
   * inject(PostService) le dice a Angular:
   * "Dame la instancia del PostService"
   *
   * Angular busca el servicio en su sistema de inyección
   * y te entrega la MISMA instancia que cualquier otro
   * componente que lo pida (Singleton).
   *
   * Comparación:
   *
   * React:
   *   const { getAll, getById } = usePosts();
   *   // Cada componente obtiene su propia instancia
   *
   * Angular:
   *   private postService = inject(PostService);
   *   // Todos los componentes comparten la misma instancia
   *
   * "private" porque ningún otro componente necesita
   * acceder al servicio a través de este componente.
   * Es buena práctica mantener las dependencias privadas.
   */
  private postService = inject(PostService);

  /**
   * Array de posts obtenido del servicio.
   *
   * Llamamos getAll() una vez y guardamos el resultado.
   * Como nuestro servicio retorna datos estáticos,
   * esto es suficiente.
   *
   * En una app real con datos del servidor, usarías:
   *   posts = signal<Post[]>([]);
   *   ngOnInit() {
   *     this.postService.getAll().subscribe(posts => {
   *       this.posts.set(posts);
   *     });
   *   }
   *
   * O con el nuevo resource() de Angular 21.
   * Pero eso lo veremos en proyectos posteriores.
   *
   * "protected" para que el template pueda acceder a posts
   * pero otros componentes no.
   */
  protected posts = this.postService.getAll();
}