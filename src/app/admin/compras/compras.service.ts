import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ComprasService {
  private apiUrl = 'http://localhost:3000/api/compras';

  constructor(private http: HttpClient) {}

  registrarCompra(compra: any): Observable<any> {
    return this.http.post(this.apiUrl, compra);
  }
}