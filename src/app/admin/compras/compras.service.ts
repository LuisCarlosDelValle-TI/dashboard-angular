import { environment } from '../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ComprasService {
  // Esta variable YA tiene guardado ".../api/compras"
  private URL = `${environment.apiUrl}/compras`;

  constructor(private http: HttpClient) {}

  registrarCompra(compra: any): Observable<any> {
    // MAL: return this.http.post(environment.apiUrl, compra);
    // BIEN: Usamos la variable de arriba que tiene la ruta completa
    return this.http.post(this.URL, compra); 
  }
}