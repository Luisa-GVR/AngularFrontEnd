export interface RegisterRequest {
  email: string;
  password: string;
  tipoUsuario: 'USUARIO' | 'ADMIN';
}
