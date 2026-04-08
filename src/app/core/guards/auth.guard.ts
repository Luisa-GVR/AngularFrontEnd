import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si ya tenemos el usuario en memoria, verificar roles directamente
  if (authService.isAuthenticated()) {
    const role = authService.getUserRole();
    const requiredRoles = route.data['roles'] as string[];

    if (requiredRoles && role && !requiredRoles.includes(role)) {
      router.navigate(['/']);
      return false;
    }
    return true;
  }

  // Si no hay usuario en memoria, verificar con el backend
  return authService.getCurrentUser().pipe(
    map(response => {
      if (!response.role) {
        router.navigate(['/auth/login']);
        return false;
      }

      const requiredRoles = route.data['roles'] as string[];
      if (requiredRoles && !requiredRoles.includes(response.role)) {
        router.navigate([response.redirectUrl || '/']);
        return false;
      }

      return true;
    }),
    catchError(() => {
      router.navigate(['/auth/login']);
      return of(false);
    })
  );
};
