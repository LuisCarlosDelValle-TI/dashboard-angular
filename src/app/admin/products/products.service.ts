import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  // Estas variables ya tienen la ruta completa, ÚSALAS abajo
  private apiUrl = `${environment.apiUrl}/productos`;
  private catUrl = `${environment.apiUrl}/categorias`; 

  constructor(private http: HttpClient) { }

  getProducts(): Observable<any[]> {
    // MAL: environment.apiUrl (llamaría a /api)
    // BIEN: this.apiUrl (llama a /api/productos)
    return this.http.get<any[]>(this.apiUrl);
  }

  getCategories(): Observable<any[]> {
    // BIEN: usamos catUrl para que vaya a /api/categorias
    return this.http.get<any[]>(this.catUrl);
  }

  createProduct(productData: any): Observable<any> {
    return this.http.post(this.apiUrl, productData);
  }

  updateProduct(id: number, productData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, productData);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}