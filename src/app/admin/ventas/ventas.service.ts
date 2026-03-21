import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  // 1. Esta variable YA tiene el "/ventas" al final
  private apiUrl = `${environment.apiUrl}/ventas`; 

  constructor(private http: HttpClient) {}

  getVentas(): Observable<any> {
    // MAL: environment.apiUrl (va a /api)
    // BIEN: this.apiUrl (va a /api/ventas)
    return this.http.get(this.apiUrl);
  }

  crearVenta(venta: any): Observable<any> {
    // BIEN: usamos la variable que definimos arriba
    return this.http.post(this.apiUrl, venta);
  }
}