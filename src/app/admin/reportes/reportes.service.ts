import { environment } from './../../../environments/environment'; 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private apiUrl = `${environment.apiUrl}/proveedores`;

  constructor(private http: HttpClient) {}

  getVentas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/ventas`);
  }

  getDetalleVenta(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/ventas/${id}`);
  }
}