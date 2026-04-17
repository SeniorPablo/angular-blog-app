/**
 * post-detail.ts - Página de detalle de un post
 * Ubicación: src/app/pages/post-detail/post-detail.ts
 *
 * Este componente muestra el contenido completo de un post.
 * Lo más importante aquí es cómo leer el parámetro :id de la URL.
 *
 * La ruta es: /posts/:id (ej: /posts/1, /posts/2)
 *
 * EN REACT:
 *
 *   function PostDetail() {
 *     const { id } = useParams();
 *     const { getById } = usePosts();
 *     const navigate = useNavigate();
 *
 *     const post = getById(Number(id));
 *
 *     if (!post) return <p>Post no encontrado</p>;
 *
 *     return (
 *       <article>
 *         <button onClick={() => navigate('/posts')}>← Volver</button>
 *         <h1>{post.title}</h1>
 *         <p>{post.content}</p>
 *       </article>
 *     );
 *   }
 *
 * EN ANGULAR (21):
 *
 * Angular 21 tiene una feature muy elegante: los parámetros
 * de ruta se pueden recibir directamente como input().
 *
 * Antes (Angular < 16):
 *   constructor(private route: ActivatedRoute) {}
 *   ngOnInit() {
 *     this.route.params.subscribe(params => {
 *       this.id = params['id'];
 *     });
 *   }
 *
 * Ahora (Angular 21):
 *   id = input<string>();  // Angular lo llena automáticamente
 *
 * ¡El parámetro :id de la ruta se bindea como un input!
 * Es como si la URL fuera un "componente padre" que pasa props.
 *
 * Para que esto funcione, necesitas habilitar
 * withComponentInputBinding() en app.config.ts.
 * Lo haremos después de crear este componente.
 */

import { Component, inject, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-detail',
  imports: [RouterLink],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css'
})
export class PostDetail {

  /**
   * Inyectamos el servicio para buscar el post por ID.
   */
  private postService = inject(PostService);

  /**
   * ============================================
   * PARÁMETRO DE RUTA COMO INPUT
   * ============================================
   *
   * id = input<string>()
   *
   * Angular 21 bindea el parámetro :id de la URL a este input.
   * Cuando el usuario navega a /posts/3, este input recibe "3".
   *
   * IMPORTANTE: siempre llega como STRING, igual que en React.
   *
   * React:   const { id } = useParams();    // id es string
   * Angular: id = input<string>();           // id es string
   *
   * El nombre del input DEBE coincidir con el nombre del
   * parámetro en la ruta: path: 'posts/:id' → id = input()
   *
   * Si la ruta fuera 'posts/:slug', usarías:
   *   slug = input<string>();
   */
  id = input<string>();

  /**
   * ============================================
   * COMPUTED - Buscar el post basado en el ID
   * ============================================
   *
   * Usamos computed() para derivar el post del id.
   * Cada vez que id() cambie (si el usuario navega a otro post),
   * computed() se recalcula automáticamente.
   *
   * React equivalente:
   *   const post = useMemo(
   *     () => getById(Number(id)),
   *     [id]
   *   );
   *
   * Angular:
   *   post = computed(() => this.postService.getById(Number(this.id())));
   *
   * Nota: Number(this.id()) convierte el string "3" a número 3
   * porque nuestro servicio espera un number.
   */
  protected post = computed(() => {
    const id = this.id();
    if (!id) return undefined;
    return this.postService.getById(Number(id));
  });
}