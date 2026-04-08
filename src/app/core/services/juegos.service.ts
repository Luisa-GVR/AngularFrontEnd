import { Injectable } from '@angular/core';
import { Juego, Resena } from '../models';

@Injectable({ providedIn: 'root' })
export class JuegosService {

  private usuarios = [
    { id: 1, nombre: 'NightOwl_87',   avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=NightOwl',   totalResenas: 142 },
    { id: 2, nombre: 'SteelDragon',   avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=SteelDragon', totalResenas: 38  },
    { id: 3, nombre: 'CasualGamer99', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Casual',      totalResenas: 7   },
    { id: 4, nombre: 'ProReviewer',   avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=ProReview',   totalResenas: 310 },
    { id: 5, nombre: 'PixelWitch',    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=PixelWitch',  totalResenas: 55  },
  ];

  private juegos: Juego[] = [
    {
      id: 1,
      nombre: 'Elden Ring',
      portada: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg',
      genero: 'RPG / Acción',
      desarrollador: 'FromSoftware',
      fechaLanzamiento: new Date('2022-02-25'),
      descripcion: 'Un RPG de acción ambientado en el Anillo Antiguo, con un mundo abierto diseñado por Hidetaka Miyazaki y George R.R. Martin.',
      resenas: [
        {
          id: 1, juegoId: 1,
          usuario: this.usuarios[0],
          recomendado: true,
          comentario: 'Una obra maestra absoluta. El mundo abierto se siente vivo y cada rincón esconde algo nuevo. La curva de dificultad es brutal pero justa.',
          fecha: new Date('2024-01-15'),
          utilesCount: 234
        },
        {
          id: 2, juegoId: 1,
          usuario: this.usuarios[2],
          recomendado: false,
          comentario: 'Demasiado difícil para mi gusto. Si no eres fan del género de Souls probablemente no lo disfrutes. El tutorial no explica nada.',
          fecha: new Date('2024-02-03'),
          utilesCount: 87
        },
        {
          id: 3, juegoId: 1,
          usuario: this.usuarios[3],
          recomendado: true,
          comentario: 'Con más de 200 horas encima puedo decir que es el mejor juego de la generación. El diseño de bosses es impecable.',
          fecha: new Date('2023-11-20'),
          utilesCount: 512
        }
      ]
    },
    {
      id: 2,
      nombre: 'Hades',
      portada: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/capsule_616x353.jpg',
      genero: 'Roguelike / Acción',
      desarrollador: 'Supergiant Games',
      fechaLanzamiento: new Date('2020-09-17'),
      descripcion: 'Escapa del Inframundo en este roguelike de acción donde cada intento revela más de la historia y el mundo.',
      resenas: [
        {
          id: 4, juegoId: 2,
          usuario: this.usuarios[1],
          recomendado: true,
          comentario: 'El mejor roguelike que existe. La narrativa no se interrumpe aunque mueras mil veces, al contrario, cada muerte avanza la historia.',
          fecha: new Date('2024-03-01'),
          utilesCount: 189
        },
        {
          id: 5, juegoId: 2,
          usuario: this.usuarios[4],
          recomendado: true,
          comentario: 'Arte, música y gameplay perfectamente integrados. Zagreus es uno de los mejores protagonistas en años.',
          fecha: new Date('2024-01-28'),
          utilesCount: 76
        }
      ]
    },
    {
      id: 3,
      nombre: 'Hollow Knight',
      portada: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/capsule_616x353.jpg',
      genero: 'Metroidvania',
      desarrollador: 'Team Cherry',
      fechaLanzamiento: new Date('2017-02-24'),
      descripcion: 'Explora un vasto reino subterráneo de insectos y héroes. Embárcate en un viaje épico hacia los secretos de un reino olvidado.',
      resenas: [
        {
          id: 6, juegoId: 3,
          usuario: this.usuarios[3],
          recomendado: true,
          comentario: 'Por $15 dólares te dan 60+ horas de contenido de calidad AAA. Team Cherry redefinió lo que un estudio indie puede lograr.',
          fecha: new Date('2023-12-10'),
          utilesCount: 445
        },
        {
          id: 7, juegoId: 3,
          usuario: this.usuarios[0],
          recomendado: true,
          comentario: 'El mapa es enorme y la atmosfera es increíble. El combate tiene una curva de aprendizaje pero vale cada segundo.',
          fecha: new Date('2024-02-14'),
          utilesCount: 98
        },
        {
          id: 8, juegoId: 3,
          usuario: this.usuarios[2],
          recomendado: false,
          comentario: 'Me perdí demasiado seguido. Si no tienes paciencia para explorar sin dirección clara, puede frustrarte.',
          fecha: new Date('2024-01-05'),
          utilesCount: 34
        }
      ]
    },
    {
      id: 4,
      nombre: 'Cyberpunk 2077',
      portada: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/capsule_616x353.jpg',
      genero: 'RPG / Mundo abierto',
      desarrollador: 'CD Projekt Red',
      fechaLanzamiento: new Date('2020-12-10'),
      descripcion: 'Un RPG de mundo abierto ambientado en Night City, una megalópolis obsesionada con el poder, el glamour y la modificación corporal.',
      resenas: [
        {
          id: 9, juegoId: 4,
          usuario: this.usuarios[1],
          recomendado: true,
          comentario: 'Post-parches es un juego completamente diferente. La historia de V y Johnny es de las mejores que he jugado. Night City se siente viva.',
          fecha: new Date('2024-03-10'),
          utilesCount: 321
        },
        {
          id: 10, juegoId: 4,
          usuario: this.usuarios[4],
          recomendado: false,
          comentario: 'Llegué tarde a la fiesta y aún con todos los parches sigue sintiéndose incompleto comparado con lo prometido en los trailers.',
          fecha: new Date('2024-02-20'),
          utilesCount: 156
        }
      ]
    }
  ];

  getAll(): Juego[] {
    return this.juegos;
  }

  getById(id: number): Juego | undefined {
    return this.juegos.find(j => j.id === id);
  }

  // Helpers de estadísticas
  getPorcentajePositivo(juego: Juego): number {
    if (juego.resenas.length === 0) return 0;
    const positivas = juego.resenas.filter(r => r.recomendado).length;
    return Math.round((positivas / juego.resenas.length) * 100);
  }

  getEtiquetaScore(porcentaje: number): string {
    if (porcentaje >= 95) return 'Extremadamente positivo';
    if (porcentaje >= 80) return 'Muy positivo';
    if (porcentaje >= 70) return 'Positivo';
    if (porcentaje >= 40) return 'Mixto';
    if (porcentaje >= 20) return 'Negativo';
    return 'Muy negativo';
  }

  getColorScore(porcentaje: number): string {
    if (porcentaje >= 70) return '#66c0f4'; // azul steam
    if (porcentaje >= 40) return '#a0a0a0'; // gris
    return '#c6402d';                        // rojo
  }
}