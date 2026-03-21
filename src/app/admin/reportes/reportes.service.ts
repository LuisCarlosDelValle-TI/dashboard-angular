import { environment } from './../../../environments/environment'; 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private salesUrl = `${environment.apiUrl}/ventas`;

  constructor(private http: HttpClient) {}

  getVentas(): Observable<any[]> {
    return this.http.get<any[]>(this.salesUrl);
  }

  getDetalleVenta(id: any): Observable<any> {
    // La diagonal / es vital para que Render encuentre el ID
    return this.http.get(`${this.salesUrl}/${id}`);
  }
}