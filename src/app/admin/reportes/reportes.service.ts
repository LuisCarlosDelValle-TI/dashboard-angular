import { environment } from './../../../environments/environment'; 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  // Asegúrate de que salesUrl NO tenga una diagonal al final
  private salesUrl = `${environment.apiUrl}/ventas`;

  constructor(private http: HttpClient) {}

  // Para llenar la tabla (La que se puso en blanco)
  getVentas(): Observable<any> {
    return this.http.get(this.salesUrl);
  }

  // Para el maldito ticket
  getDetalleVenta(id: number | string): Observable<any> {
    // Aquí forzamos la diagonal para que la URL sea /api/ventas/5
    return this.http.get(`${this.salesUrl}/${id}`);
  }
}