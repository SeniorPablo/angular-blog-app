/**
 * app.ts - Componente raíz del Blog SPA
 * Ubicación: src/app/app.ts
 *
 * En una SPA, el componente raíz tiene dos responsabilidades:
 * 1. Mostrar la barra de navegación (siempre visible)
 * 2. Mostrar el contenido de la página actual (<router-outlet>)
 *
 * Es exactamente el mismo patrón en React:
 *
 *   function App() {
 *     return (
 *       <BrowserRouter>
 *         <Navbar />             ← Siempre visible
 *         <Routes>
 *           <Route ... />        ← Cambia según la URL
 *         </Routes>
 *       </BrowserRouter>
 *     );
 *   }
 *
 * En Angular:
 *
 *   template: `
 *     <app-navbar />              ← Siempre visible
 *     <router-outlet />           ← Cambia según la URL
 *   `
 *
 * <router-outlet> es el equivalente a <Routes> + <Route>.
 * Angular Router inyecta el componente de la ruta actual
 * DENTRO de router-outlet automáticamente.
 *
 * CONCEPTO: RouterLinkActive
 *
 * En React resaltarías el link activo así:
 *   <NavLink to="/posts" className={({ isActive }) =>
 *     isActive ? 'active' : ''
 *   }>
 *
 * En Angular usas la directiva routerLinkActive:
 *   <a routerLink="/posts" routerLinkActive="active">
 *
 * Angular agrega automáticamente la clase CSS "active"
 * cuando la URL actual coincide con el routerLink.
 */

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  /**
   * imports necesarios para routing:
   *
   * - RouterOutlet: el <router-outlet> donde se renderizan las páginas
   * - RouterLink: la directiva routerLink para navegación SPA
   * - RouterLinkActive: la directiva que agrega clases CSS al link activo
   *
   * En React importarías:
   *   import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
   */
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { }