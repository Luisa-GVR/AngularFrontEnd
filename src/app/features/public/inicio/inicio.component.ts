import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { JuegosService } from '../../../core/services/juegos.service';
import { Juego } from '../../../core/models';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent implements OnInit {
  private juegosService = inject(JuegosService);
 
  destacados: Juego[] = [];
  juegoHero: Juego | undefined;
 
  ngOnInit() {
    const todos = this.juegosService.getAll();
    this.juegoHero = todos[0];
    this.destacados = todos.slice(1);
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
 