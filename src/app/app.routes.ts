/**
 * app.routes.ts - Definición de todas las rutas de la aplicación
 * Ubicación: src/app/app.routes.ts
 *
 * Este archivo es el equivalente a tu configuración de React Router.
 *
 * EN REACT (v6+):
 *
 *   <BrowserRouter>
 *     <Routes>
 *       <Route path="/" element={<Home />} />
 *       <Route path="/posts" element={<PostList />} />
 *       <Route path="/posts/:id" element={<PostDetail />} />
 *       <Route path="/about" element={<About />} />
 *       <Route path="/admin" element={<Admin />} />
 *       <Route path="*" element={<NotFound />} />
 *     </Routes>
 *   </BrowserRouter>
 *
 * EN ANGULAR:
 *
 *   Las rutas se definen como un array de objetos.
 *   Cada objeto tiene al menos: path y component (o loadComponent).
 *   No se usa JSX, es configuración pura en TypeScript.
 *
 * DIFERENCIA CLAVE:
 *
 * React Router define rutas en JSX (declarativo visual).
 * Angular Router define rutas en un array de objetos (declarativo de datos).
 * Ambos son declarativos, solo cambia la forma.
 */

import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

/**
 * Routes es un tipo de Angular que define un array de rutas.
 * Cada ruta es un objeto con estas propiedades principales:
 *
 * - path: la URL (sin la barra inicial /)
 * - component: el componente que se renderiza (carga inmediata)
 * - loadComponent: el componente con lazy loading (carga bajo demanda)
 * - title: título de la pestaña del navegador
 * - canActivate: array de guards que protegen la ruta
 * - redirectTo: redirige a otra ruta
 * - pathMatch: cómo comparar el path ('full' o 'prefix')
 *
 * LAZY LOADING - loadComponent vs component:
 *
 * En React:
 *   // Carga inmediata (incluido en el bundle principal)
 *   import Home from './pages/Home';
 *   <Route path="/" element={<Home />} />
 *
 *   // Lazy loading (se descarga solo cuando el usuario navega ahí)
 *   const Home = React.lazy(() => import('./pages/Home'));
 *   <Route path="/" element={<Suspense><Home /></Suspense>} />
 *
 * En Angular:
 *   // Carga inmediata
 *   import { Home } from './pages/home/home';
 *   { path: '', component: Home }
 *
 *   // Lazy loading
 *   { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home) }
 *
 * Usaremos LAZY LOADING en todas las rutas porque:
 * 1. Es la práctica recomendada en Angular 21
 * 2. Mejora la performance (cada página se descarga solo cuando se necesita)
 * 3. Es más parecido a cómo funcionan las apps modernas de React con Next.js
 */
export const routes: Routes = [
  /**
   * Ruta raíz - Página de inicio
   *
   * path: '' → coincide con la URL base (http://localhost:4200/)
   *
   * loadComponent: usa una función arrow que importa dinámicamente
   * el componente. Angular descargará este código solo cuando
   * el usuario visite esta ruta.
   *
   * title: Angular actualiza automáticamente el <title> del navegador.
   * En React necesitarías react-helmet o useEffect para esto.
   */
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
    title: 'Blog Angular - Inicio'
  },

  /**
   * Lista de posts
   *
   * path: 'posts' → coincide con /posts
   */
  {
    path: 'posts',
    loadComponent: () => import('./pages/post-list/post-list').then(m => m.PostList),
    title: 'Blog Angular - Posts'
  },

  /**
   * Detalle de un post - Ruta con PARÁMETRO DINÁMICO
   *
   * path: 'posts/:id' → coincide con /posts/1, /posts/2, etc.
   *
   * :id es un parámetro de ruta, igual que en React Router.
   *
   * React:   <Route path="/posts/:id" element={<PostDetail />} />
   *          const { id } = useParams();
   *
   * Angular: { path: 'posts/:id', loadComponent: ... }
   *          El componente lee el parámetro con input() o ActivatedRoute.
   *
   * En Angular 21 los parámetros se pueden recibir como input()
   * directamente en el componente, lo cual es muy elegante.
   * Lo veremos cuando creemos PostDetail.
   */
  {
    path: 'posts/:id',
    loadComponent: () => import('./pages/post-detail/post-detail').then(m => m.PostDetail),
    title: 'Blog Angular - Post'
  },

  /**
   * Página About
   */
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.About),
    title: 'Blog Angular - Sobre Nosotros'
  },

  /**
   * Página Admin - RUTA PROTEGIDA con Guard
   *
   * canActivate: [authGuard]
   *
   * Esto es un "guard" que se ejecuta ANTES de cargar la ruta.
   * Si el guard retorna true, la navegación continúa.
   * Si retorna false, la navegación se bloquea.
   *
   * React equivalente (React Router v6):
   *   <Route
   *     path="/admin"
   *     element={
   *       <ProtectedRoute>
   *         <Admin />
   *       </ProtectedRoute>
   *     }
   *   />
   *
   *   function ProtectedRoute({ children }) {
   *     const isAuth = useAuth();
   *     return isAuth ? children : <Navigate to="/" />;
   *   }
   *
   * En Angular el guard es una función separada que se
   * declara en canActivate. Es más limpio porque la lógica
   * de protección no está mezclada con el componente.
   */
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then(m => m.Admin),
    canActivate: [authGuard],
    title: 'Blog Angular - Admin'
  },

  /**
   * Ruta wildcard - Captura cualquier URL no definida
   *
   * path: '**' → coincide con CUALQUIER ruta no encontrada.
   * Redirige al inicio.
   *
   * React:   <Route path="*" element={<Navigate to="/" />} />
   * Angular: { path: '**', redirectTo: '' }
   *
   * IMPORTANTE: esta ruta SIEMPRE debe ser la última del array.
   * Angular evalúa las rutas en orden, de arriba a abajo.
   * Si pones ** primero, captura todo y las demás rutas no funcionan.
   */
  {
    path: '**',
    redirectTo: ''
  }
];