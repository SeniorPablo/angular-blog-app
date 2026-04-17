/**
 * app.config.ts - Configuración global de la aplicación
 * Ubicación: src/app/app.config.ts
 *
 * Aquí configuramos los providers globales de la app.
 * El cambio principal es agregar withComponentInputBinding()
 * para que los parámetros de ruta se bindeen como inputs.
 *
 * EN REACT:
 *
 * React Router no necesita configuración extra para useParams().
 * Simplemente funciona dentro de cualquier componente
 * que esté dentro de un <BrowserRouter>.
 *
 * EN ANGULAR:
 *
 * Para que los parámetros de ruta (:id) se puedan recibir
 * como input() en los componentes, necesitas habilitar
 * withComponentInputBinding() explícitamente.
 *
 * Sin esto:
 *   - Los parámetros solo se leen con ActivatedRoute
 *   - input() no recibe el parámetro automáticamente
 *
 * Con esto:
 *   - Los parámetros se bindean a inputs con el mismo nombre
 *   - id = input<string>() recibe el :id de la ruta
 *   - Es más limpio y moderno
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    /**
     * provideRouter(routes, ...features)
     *
     * El primer argumento son las rutas que definimos.
     * Los argumentos siguientes son "features" opcionales
     * que extienden el comportamiento del router.
     *
     * withComponentInputBinding():
     *
     * Habilita que los parámetros de ruta se bindeen
     * automáticamente a los inputs de los componentes.
     *
     * Sin esta feature:
     *   // Necesitas inyectar ActivatedRoute
     *   private route = inject(ActivatedRoute);
     *   ngOnInit() {
     *     this.route.params.subscribe(params => {
     *       this.id = params['id'];
     *     });
     *   }
     *
     * Con esta feature:
     *   // El parámetro llega como input automáticamente
     *   id = input<string>();
     *
     * OTRAS FEATURES DISPONIBLES:
     *
     * withDebugTracing()          → Log de navegación en consola
     * withHashLocation()          → Usa # en las URLs (como HashRouter en React)
     * withPreloading(strategy)    → Pre-carga rutas lazy en background
     * withViewTransitions()       → Animaciones entre rutas (como View Transitions API)
     */
    provideRouter(
      routes,
      withComponentInputBinding()
    )
  ]
};