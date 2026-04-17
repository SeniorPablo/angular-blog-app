/**
 * admin.ts - Página de administración (ruta protegida)
 * Ubicación: src/app/pages/admin/admin.ts
 *
 * Esta página SOLO se carga si el authGuard retorna true.
 * Si el guard retorna false o un UrlTree, el usuario
 * nunca llega aquí y este código ni siquiera se descarga
 * (gracias al lazy loading).
 *
 * FLUJO COMPLETO:
 *
 * 1. Usuario hace click en "Admin"
 * 2. Angular Router intercepta la navegación
 * 3. Revisa canActivate: [authGuard]
 * 4. Ejecuta authGuard()
 * 5a. Si retorna true → descarga y muestra este componente
 * 5b. Si retorna UrlTree → redirige (nunca llega aquí)
 *
 * EN REACT:
 *
 *   // El componente siempre se descarga, el wrapper decide si mostrarlo
 *   <Route path="/admin" element={
 *     <ProtectedRoute>
 *       <Admin />          ← Este código SÍ se descarga
 *     </ProtectedRoute>
 *   } />
 *
 * EN ANGULAR:
 *
 *   // El guard se ejecuta ANTES del loadComponent
 *   { path: 'admin',
 *     canActivate: [authGuard],
 *     loadComponent: ...   ← Este código NO se descarga si el guard falla
 *   }
 *
 * Ventaja de Angular: si el guard falla, el código del
 * componente ni siquiera viaja por la red. Mejor performance
 * y seguridad porque el código protegido no se expone.
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin { }