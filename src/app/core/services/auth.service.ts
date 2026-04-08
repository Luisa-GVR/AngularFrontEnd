import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse } from '../models/auth-response.model';
import { RegisterRequest } from '../models/register-request.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/api/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.checkAuthStatus();
  }


  /**
   * POST /auth/register
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request, {
      withCredentials: true
    });
  }

  /**
   * POST /auth/login (form login manejado por Spring Security)
   * Usa URLSearchParams para enviar como form data
   */
  login(email: string, password: string): Observable<AuthResponse> {
    const body = new URLSearchParams();
    body.set('username', email);
    body.set('password', password);

    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      withCredentials: true
    }).pipe(
      tap(response => {
        if (response.role) {
          this.currentUserSubject.next({
            id: 0,
            email: email,
            tipoUsuario: response.role as any
          });
        }
      })
    );
  }


  /**
   * POST /auth/logout
   */
  logout(): Observable<void> {
    return this.http.post<void>('/auth/logout', {}, {
      withCredentials: true
    }).pipe(
      tap(() => this.currentUserSubject.next(null))
    );
  }

   /**
   * GET /auth/me
   * Obtiene info del usuario autenticado actual
   */
  getCurrentUser(): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(`${this.apiUrl}/me`, {
      withCredentials: true
    }).pipe(
      tap(response => {
        if (response.role) {
          // Actualizar el BehaviorSubject con los datos del usuario
          this.currentUserSubject.next({
            id: 0, // El backend no devuelve ID en AuthResponse, ajustar si es necesario
            email: '', // Tampoco devuelve email, ajustar si es necesario
            tipoUsuario: response.role as any
          });
        }
      })
    );
  }

  /**
   * Verifica el estado de autenticación al cargar la app
   */
  private checkAuthStatus(): void {
    this.getCurrentUser().subscribe({
      next: () => {},
      error: () => this.currentUserSubject.next(null)
    });
  }

  /**
   * Helper para saber si hay usuario autenticado
   */
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  /**
   * Helper para obtener el rol del usuario actual
   */
  getUserRole(): string | null {
    return this.currentUserSubject.value?.tipoUsuario || null;
  }
}
