import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// 1. IMPORTA EL ENVIRONMENT (Asegúrate de poner bien los puntos ../ según la carpeta)
import { environment } from './../../../environments/environment'; 

@Injectable({ providedIn: 'root' })
export class ProveedoresService {
  // 2. USA LA VARIABLE CENTRALIZADA
  private apiUrl = `${environment.apiUrl}/proveedores`;

  constructor(private http: HttpClient) {}

  obtenerProveedores(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  crearProveedor(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  actualizarProveedor(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  eliminarProveedor(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}