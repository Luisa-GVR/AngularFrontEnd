export interface Usuario {
  id: number;
  nombre: string;
  avatar: string;
  totalResenas: number;
}

export interface Resena {
  id: number;
  juegoId: number;
  usuario: Usuario;
  recomendado: boolean;
  comentario: string;
  fecha: Date;
  utilesCount: number;
}

export interface Juego {
  id: number;
  nombre: string;
  portada: string;
  genero: string;
  desarrollador: string;
  fechaLanzamiento: Date;
  descripcion: string;
  resenas: Resena[];
}