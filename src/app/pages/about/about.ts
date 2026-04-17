/**
 * about.ts - Página "Sobre Nosotros"
 * Ubicación: src/app/pages/about/about.ts
 *
 * Este es el tipo de componente más simple: sin estado,
 * sin servicios, sin inputs, sin outputs.
 * Solo estructura HTML y estilos.
 *
 * En React sería:
 *
 *   function About() {
 *     return (
 *       <div>
 *         <h1>Sobre Nosotros</h1>
 *         <p>Somos un equipo...</p>
 *       </div>
 *     );
 *   }
 *
 * No todos los componentes necesitan ser complejos.
 * Las páginas estáticas son componentes perfectamente
 * válidos tanto en React como en Angular.
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About { }