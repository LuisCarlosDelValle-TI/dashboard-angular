import { environment } from './../../../environments/environment'; 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private salesUrl = `${environment.apiUrl}/ventas`;
  private dashUrl = `${environment.apiUrl}/dashboard`; 

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<any> {
    return this.http.get(this.dashUrl);
  }

  getVentas(): Observable<any> {
    return this.http.get(this.salesUrl);
  }

  getDetalleVenta(id: number | string): Observable<any> {
    // IMPORTANTE: Aquí va la diagonal para que no se pegue el ID a la palabra ventas
    return this.http.get(`${this.salesUrl}/${id}`);
  }
}