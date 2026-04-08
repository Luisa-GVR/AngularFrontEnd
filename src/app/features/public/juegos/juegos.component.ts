import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegosService } from '../../../core/services/juegos.service';
import { Juego } from '../../../core/models';

@Component({
  selector: 'app-juegos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './juegos.component.html',
  styleUrl: './juegos.component.css',
})

export class JuegosComponent implements OnInit {
  private juegosService = inject(JuegosService);
 
  juegos: Juego[] = [];
  filtro: string = '';
  generos: string[] = [];
  generoActivo: string = 'Todos';
 
  ngOnInit() {
    this.juegos = this.juegosService.getAll();
    const set = new Set(this.juegos.map(j => j.genero));
    this.generos = ['Todos', ...Array.from(set)];
  }
 
  get juegosFiltrados(): Juego[] {
    return this.juegos.filter(j => {
      const matchGenero = this.generoActivo === 'Todos' || j.genero === this.generoActivo;
      const matchTexto  = j.nombre.toLowerCase().includes(this.filtro.toLowerCase());
      return matchGenero && matchTexto;
    });
  }
 
  setGenero(genero: string) {
    this.generoActivo = genero;
  }
 
  onFiltro(event: Event) {
    this.filtro = (event.target as HTMLInputElement).value;
  }
 
  getPorcentaje(juego: Juego): number {
    return this.juegosService.getPorcentajePositivo(juego);
  }
 
  getEtiqueta(juego: Juego): string {
    return this.juegosService.getEtiquetaScore(this.getPorcentaje(juego));
  }
 
  getColor(juego: Juego): string {
    return this.juegosService.getColorScore(this.getPorcentaje(juego));
  }
}