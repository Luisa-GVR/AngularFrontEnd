import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // PÚBLICO
  {
    path: '',
    loadComponent: () => import('./layouts/public-layout/public-layout.component')
      .then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/public/inicio/inicio.component')
          .then(m => m.InicioComponent)
      },
      {
        path: 'juegos',
        loadComponent: () => import('./features/public/juegos/juegos.component')
          .then(m => m.JuegosComponent)
      },
      {
        path: 'juegos/:id',
        loadComponent: () => import('./features/public/juegos/detalle-juego/detalle-juego.component')
          .then(m => m.DetalleJuegoComponent)
      }
    ]
  },

  // AUTH
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component')
      .then(m => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component')
          .then(m => m.LoginComponent)
      },
      {
        path: 'registro',
        loadComponent: () => import('./features/auth/registro/registro.component')
          .then(m => m.RegistroComponent)
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },

  // USUARIO
  {
    path: 'resenador',
    loadComponent: () => import('./layouts/usuario-layout/usuario-layout.component')
      .then(m => m.UsuarioLayoutComponent),
    canActivate: [AuthGuard],
    data: { roles: ['RESENADOR'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./features/usuario/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'nueva',
        loadComponent: () => import('./features/usuario/nueva-resena/nueva-resena.component')
          .then(m => m.NuevaResenaComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./features/usuario/perfil/perfil.component')
          .then(m => m.PerfilComponent)
      }
    ]
  },

  // ADMIN
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component')
      .then(m => m.AdminLayoutComponent),
    canActivate: [AuthGuard],
    data: { roles: ['ADMIN'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'juegos',
        loadComponent: () => import('./features/admin/juegos/juegos.component')
          .then(m => m.JuegosComponent)
      },
      {
        path: 'juegos/nuevo',
        loadComponent: () => import('./features/admin/juegos/nuevo-juego/nuevo-juego.component')
          .then(m => m.NuevoJuegoComponent)
      }
    ]
  },

  // ── 404 ──────────────────────────────
  { path: '**', redirectTo: '' }
];