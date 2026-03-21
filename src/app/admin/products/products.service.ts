import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// 1. IMPORTA EL ENVIRONMENT (Asegúrate que la ruta de puntos llegue a src/environments)
import { environment } from './../../../environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  // 2. USA LA VARIABLE DEL ENVIRONMENT
  private apiUrl = `${environment.apiUrl}/productos`;
  private catUrl = `${environment.apiUrl}/categorias`; 

  constructor(private http: HttpClient) { }

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(this.catUrl);
  }

  createProduct(productData: any): Observable<any> {
    return this.http.post(this.apiUrl, productData);
  }

  // AQUÍ YA NO NECESITAS localhost, USAS LA VARIABLE apiUrl
  updateProduct(id: number, productData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, productData);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}