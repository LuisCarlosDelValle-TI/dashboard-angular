import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  nombre: string;
  categoria: string;
  material: string;
  precio: number;
  stock: number;
  imagen: string;
}

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report.html',
  styleUrls: ['./report.css']
})
export class ReportComponent {

  products: Product[] = [
    {
      id: 1,
      nombre: 'Anillo Elegante',
      categoria: 'Anillo',
      material: 'Oro 14k',
      precio: 4500,
      stock: 3,
      imagen: ''
    },
    {
      id: 2,
      nombre: 'Collar Clásico',
      categoria: 'Collar',
      material: 'Plata',
      precio: 2200,
      stock: 10,
      imagen: ''
    }
  ];

  get totalProducts(): number {
    return this.products.length;
  }

  get totalStock(): number {
    return this.products.reduce((sum, p) => sum + p.stock, 0);
  }

  get lowStock(): number {
    return this.products.filter(p => p.stock < 5).length;
  }

  get inventoryValue(): number {
    return this.products.reduce((sum, p) => sum + (p.precio * p.stock), 0);
  }

}