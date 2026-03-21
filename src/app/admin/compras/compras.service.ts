import { environment } from '../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class ComprasService {
 private URL = `${environment.apiUrl}/compras`;

  constructor(private http: HttpClient) {}

  registrarCompra(compra: any): Observable<any> {
    return this.http.post(this.URL, compra);
  }
}