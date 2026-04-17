/**
 * home.ts - Componente de la página de inicio
 * Ubicación: src/app/pages/home/home.ts
 *
 * Este es un "page component" — un componente asociado a una ruta.
 * La diferencia con un componente normal es conceptual, no técnica:
 * - Componente normal: reutilizable, como un botón o un card
 * - Page component: representa una página completa de la app
 *
 * En React con React Router es lo mismo:
 *   src/pages/Home.tsx → componente asociado a <Route path="/" />
 *   src/components/Button.tsx → componente reutilizable
 *
 * CONCEPTO NUEVO: RouterLink
 *
 * En React usas <Link> de react-router-dom para navegar:
 *   import { Link } from 'react-router-dom';
 *   <Link to="/posts">Ver posts</Link>
 *
 * En Angular usas la directiva routerLink:
 *   import { RouterLink } from '@angular/router';
 *   <a routerLink="/posts">Ver posts</a>
 *
 * ¿Por qué Angular usa <a> y no un componente <Link>?
 * Porque routerLink es una DIRECTIVA que se agrega a cualquier
 * elemento HTML existente. Modifica el comportamiento del <a>
 * para navegar sin recargar la página (SPA), manteniendo
 * la semántica HTML correcta.
 *
 * En React, <Link> genera un <a> internamente.
 * En Angular, tú escribes el <a> y routerLink lo potencia.
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  /**
   * imports: [RouterLink]
   *
   * Para usar routerLink en el template, necesitas importar
   * RouterLink aquí. Recuerda: en Angular debes declarar
   * todo lo que usas en el template.
   *
   * React:   import { Link } from 'react-router-dom'; (y ya)
   * Angular: import + agregar a imports[]
   */
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  /**
   * Este componente no tiene lógica.
   * Es una página estática con enlaces de navegación.
   *
   * En React sería:
   *
   *   function Home() {
   *     return (
   *       <div>
   *         <h1>Bienvenido al Blog</h1>
   *         <Link to="/posts">Ver posts</Link>
   *       </div>
   *     );
   *   }
   *
   * No todos los componentes necesitan estado o lógica.
   * A veces solo son estructura y navegación.
   */
}