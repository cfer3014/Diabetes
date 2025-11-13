import { Component, OnInit } from '@angular/core';
import { PrediccionService } from '../../../services/prediccion.service';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-historial-predicciones',
  templateUrl: './historial-predicciones.component.html',
  styleUrls: ['./historial-predicciones.component.scss']
})
export class HistorialPrediccionesComponent implements OnInit {
  displayedColumns = [
    'fechaPrediccion',
    'glucosa',
    'imc',
    'prediccion',
    'probabilidad'
  ];
  dataSource: MatTableDataSource<any> = new MatTableDataSource();
  cargando = false;
  pacienteId = 1;

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit(): void {
    this.cargarHistorial();
  }

  cargarHistorial(): void {
    this.cargando = true;
    this.prediccionService.obtenerHistorial(this.pacienteId).subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error(error);
        this.cargando = false;
      }
    });
  }

  obtenerColorPrediccion(prediccion: string): string {
    switch (prediccion.toLowerCase()) {
      case 'alto': return '#f44336';
      case 'medio': return '#ff9800';
      case 'bajo': return '#4caf50';
      default: return '#2196f3';
    }
  }
}