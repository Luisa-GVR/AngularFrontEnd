export interface User {
  id: number;
  email: string;
  tipoUsuario: 'USUARIO' | 'ADMIN';
  nombre?: string;
}
