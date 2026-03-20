import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private apiUrl = 'http://localhost:3000/api/ventas'; // Ajusta a tu puerto real

  constructor(private http: HttpClient) {}

  getVentas(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  crearVenta(venta: any): Observable<any> {
    return this.http.post(this.apiUrl, venta);
  }
}