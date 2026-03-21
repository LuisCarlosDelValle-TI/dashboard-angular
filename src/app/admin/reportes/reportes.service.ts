import { environment } from './../../../environments/environment'; 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  // Definimos la ruta base de ventas aquí arriba
  private salesUrl = `${environment.apiUrl}/ventas`;
  // Si tienes una ruta para los totales del dashboard, ponla aquí:
  private dashUrl = `${environment.apiUrl}/dashboard`; 

  constructor(private http: HttpClient) {}

  // Para el Dashboard (los cuadritos de arriba con dinero y stock)
  getDashboardStats(): Observable<any> {
    return this.http.get(this.dashUrl);
  }

  // Para la lista de ventas
  getVentas(): Observable<any> {
    return this.http.get(this.salesUrl);
  }

  getDetalleVenta(id: number): Observable<any> {
    return this.http.get(`${this.salesUrl}/${id}`);
  }
}