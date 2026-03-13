import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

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
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,          // ✅ ngIf, ngFor, ngClass, number pipe
    FormsModule,           // ✅ ngModel
    ReactiveFormsModule    // ✅ formGroup
  ],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

  categorias = ['Anillo', 'Collar', 'Pulsera', 'Aretes', 'Reloj', 'Dije'];
  materiales = ['Oro 10k', 'Oro 14k', 'Oro 18k', 'Plata', 'Diamante'];

  products: Product[] = [
    {
      id: 1,
      nombre: 'Anillo Elegante',
      categoria: 'Anillo',
      material: 'Oro 14k',
      precio: 4500,
      stock: 3,
      imagen: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100'
    },
    {
      id: 2,
      nombre: 'Collar Clásico',
      categoria: 'Collar',
      material: 'Plata',
      precio: 2200,
      stock: 10,
      imagen: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100'
    }
  ];

  filteredProducts: Product[] = [];
  productForm!: FormGroup;
  editingProductId: number | null = null;
  searchTerm: string = '';
  selectedCategory: string = 'Todos';

  constructor(private fb: FormBuilder) {

    this.productForm = this.fb.group({
      nombre: ['', Validators.required],
      categoria: ['', Validators.required],
      material: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      imagen: ['', Validators.required]
    });

    this.filteredProducts = this.products;
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {

      const matchesSearch =
        product.nombre.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'Todos' ||
        product.categoria === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  addProduct() {
    this.editingProductId = null;
    this.productForm.reset();
  }

  saveProduct() {

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const formValue = this.productForm.value;

    if (this.editingProductId !== null) {

      this.products = this.products.map(product =>
        product.id === this.editingProductId
          ? { ...product, ...formValue }
          : product
      );

    } else {

      const newProduct: Product = {
        id: this.products.length + 1,
        ...formValue
      };

      this.products.push(newProduct);
    }

    this.filterProducts();
    this.cancel();
  }

  editProduct(product: Product) {
    this.editingProductId = product.id;
    this.productForm.patchValue(product);
  }

  deleteProduct(id: number) {

    const confirmDelete = confirm('¿Eliminar producto?');

    if (confirmDelete) {
      this.products = this.products.filter(product => product.id !== id);
      this.filterProducts();
    }
  }

  cancel() {
    this.editingProductId = null;
    this.productForm.reset();
  }

  isLowStock(stock: number): boolean {
    return stock < 5;
  }
}
