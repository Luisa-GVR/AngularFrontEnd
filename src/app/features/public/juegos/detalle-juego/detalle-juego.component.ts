import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { JuegosService } from '../../../../core/services/juegos.service';
import { Juego, Resena } from '../../../../core/models';

@Component({
  selector: 'app-detalle-juego',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './detalle-juego.component.html',
  styleUrl: './detalle-juego.component.css',
})

export class DetalleJuegoComponent implements OnInit {
  private route   = inject(ActivatedRoute);
  private service = inject(JuegosService);
 
  juego: Juego | undefined;
  porcentaje = 0;
  etiqueta   = '';
  color      = '';
 
  filtroResenas: 'todas' | 'positivas' | 'negativas' = 'todas';
 
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.juego = this.service.getById(id);
 
    if (this.juego) {
      this.porcentaje = this.service.getPorcentajePositivo(this.juego);
      this.etiqueta   = this.service.getEtiquetaScore(this.porcentaje);
      this.color      = this.service.getColorScore(this.porcentaje);
    }
  }
 
  get resenasFiltradas(): Resena[] {
    if (!this.juego) return [];
    if (this.filtroResenas === 'positivas') return this.juego.resenas.filter(r => r.recomendado);
    if (this.filtroResenas === 'negativas') return this.juego.resenas.filter(r => !r.recomendado);
    return this.juego.resenas;
  }
 
  get positivas(): number {
    return this.juego?.resenas.filter(r => r.recomendado).length ?? 0;
  }
 
  get negativas(): number {
    return this.juego?.resenas.filter(r => !r.recomendado).length ?? 0;
  }
 
  formatFecha(fecha: Date): string {
    return new Date(fecha).toLocaleDateString('es-MX', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  }
 
  setFiltro(f: 'todas' | 'positivas' | 'negativas') {
    this.filtroResenas = f;
  }
}