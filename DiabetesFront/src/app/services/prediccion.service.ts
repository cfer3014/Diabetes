import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface PrediccionRequest {
  pacienteId: number;
  glucosa: number;
  presionArterial: number;
  espesorPiel: number;
  insulina: number;
  imc: number;
  historialGenético: number;
  edad: number;
}

export interface PrediccionResponse {
  prediccionId: number;
  prediccion: string;
  probabilidad: number;
  fechaPrediccion: Date;
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {
  private apiUrl = `${environment.apiUrl}/api/predicciones`;

  constructor(private http: HttpClient) {}

  crearPrediccion(request: PrediccionRequest): Observable<PrediccionResponse> {
    return this.http.post<PrediccionResponse>(`${this.apiUrl}/crear`, request);
  }

  obtenerHistorial(pacienteId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/historial/${pacienteId}`);
  }
}