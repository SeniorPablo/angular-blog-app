/**
 * auth.guard.ts - Guard para proteger rutas que requieren autenticación
 * Ubicación: src/app/guards/auth.guard.ts
 *
 * ¿QUÉ ES UN GUARD?
 *
 * Un guard es una función que se ejecuta ANTES de que el usuario
 * llegue a una ruta. Decide si la navegación se permite o se bloquea.
 *
 * Piensa en un guard como un portero de discoteca:
 * - ¿Estás en la lista? → Pasa (return true)
 * - ¿No estás en la lista? → No entras (return false o redirect)
 *
 * EN REACT:
 *
 * React Router no tiene guards nativos. La solución común es
 * crear un componente wrapper que verifica la autenticación:
 *
 *   function ProtectedRoute({ children }: { children: ReactNode }) {
 *     const isAuthenticated = useAuth();
 *
 *     if (!isAuthenticated) {
 *       return <Navigate to="/" replace />;
 *     }
 *
 *     return children;
 *   }
 *
 *   // Uso:
 *   <Route path="/admin" element={
 *     <ProtectedRoute>
 *       <Admin />
 *     </ProtectedRoute>
 *   } />
 *
 * EN ANGULAR:
 *
 * Angular tiene guards como concepto de primera clase.
 * No necesitas crear componentes wrapper. Solo defines
 * una función y la asignas a la ruta en canActivate.
 *
 *   // Definir:
 *   export const authGuard: CanActivateFn = () => { ... };
 *
 *   // Usar:
 *   { path: 'admin', canActivate: [authGuard] }
 *
 * VENTAJAS del enfoque Angular:
 * - La protección está en la CONFIGURACIÓN de rutas, no en el template
 * - Puedes apilar múltiples guards: canActivate: [authGuard, roleGuard]
 * - El guard se ejecuta ANTES de descargar el componente (con lazy loading)
 *   así que ni siquiera se descarga el código si no tienes permiso
 *
 * TIPOS DE GUARDS EN ANGULAR:
 *
 * - canActivate: ¿Puede el usuario entrar a esta ruta?
 * - canDeactivate: ¿Puede el usuario SALIR de esta ruta? (útil para "tienes cambios sin guardar")
 * - canMatch: ¿Esta ruta aplica para este usuario? (útil para mostrar rutas diferentes según rol)
 * - resolve: Pre-carga datos antes de entrar a la ruta
 */

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

/**
 * CanActivateFn es el tipo para guards funcionales.
 *
 * Angular 21 recomienda guards funcionales (funciones)
 * sobre guards de clase (clases con implements CanActivate).
 * Es más simple y parecido a los hooks de React.
 *
 * FORMA CLÁSICA (clase - ya no recomendada):
 *   @Injectable()
 *   class AuthGuard implements CanActivate {
 *     canActivate(): boolean { ... }
 *   }
 *
 * FORMA MODERNA (función - recomendada en Angular 21):
 *   export const authGuard: CanActivateFn = () => { ... };
 *
 * Es la misma evolución que React tuvo de clases a funciones.
 */
export const authGuard: CanActivateFn = () => {

  /**
   * inject(Router) obtiene el servicio de navegación.
   *
   * Esto es Inyección de Dependencias dentro de una función.
   * En Angular puedes usar inject() tanto en clases como
   * en funciones (siempre que estén en un "contexto de inyección").
   *
   * En React usarías el hook:
   *   const navigate = useNavigate();
   */
  const router = inject(Router);

  /**
   * Simulación de autenticación.
   *
   * En una app real, aquí consultarías un AuthService
   * que verifica si el usuario tiene un token válido:
   *
   *   const authService = inject(AuthService);
   *   const isAuthenticated = authService.isLoggedIn();
   *
   * Para este proyecto usamos un simple confirm() del navegador
   * para demostrar el concepto sin complicar con login real.
   */
  const isAuthenticated = window.confirm(
    '🔐 Esta página requiere autenticación.\n\n' +
    '¿Quieres simular que estás autenticado?\n\n' +
    'Aceptar = Entrar a Admin\n' +
    'Cancelar = Volver al Inicio'
  );

  if (isAuthenticated) {
    /**
     * return true → La navegación continúa normalmente.
     * El componente Admin se carga y se muestra.
     */
    return true;
  }

  /**
   * Si no está autenticado, redirigimos al inicio.
   *
   * router.createUrlTree(['/']) crea un objeto de navegación.
   * Retornarlo en vez de false le dice a Angular
   * "no solo bloquea, sino redirige a esta ruta".
   *
   * React equivalente:
   *   return <Navigate to="/" replace />;
   *
   * Opciones que puedes retornar en un guard:
   * - true → permite la navegación
   * - false → bloquea la navegación (se queda donde está)
   * - UrlTree → redirige a otra ruta
   */
  return router.createUrlTree(['/']);
};