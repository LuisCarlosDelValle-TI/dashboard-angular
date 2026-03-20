import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../products/products.service';
import { ComprasService } from './compras.service';
import { ProveedoresService } from '../proveedores/proveedores.service'; // <--- IMPORTADO
import Swal from 'sweetalert2';

@Component({
  selector: 'app-compras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compras.html',
  styleUrls: ['../ventas/ventas.css']
})
export class ComprasComponent implements OnInit {
  productos: any[] = [];
  proveedores: any[] = []; 
  carrito: any[] = [];
  
  productoSeleccionado: any = null;
  idProveedor: any = null;
  cantidad: number = 1;
  costoUnitario: number = 0;
  totalCompra: number = 0;

  constructor(
    private productsService: ProductsService,
    private comprasService: ComprasService,
    private proveedoresService: ProveedoresService, // <--- INYECTADO
    private cdr: ChangeDetectorRef                  // <--- INYECTADO
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos() {
    this.productsService.getProducts().subscribe(data => {
      this.productos = data;
    });
    
    // <--- DESCOMENTADO Y CORREGIDO
    this.proveedoresService.obtenerProveedores().subscribe(data => {
      this.proveedores = data;
      this.cdr.detectChanges(); // Fuerza a que aparezcan en el HTML
    });
  }

  agregarAlCarrito() {
    if (!this.productoSeleccionado || this.cantidad < 1 || this.costoUnitario <= 0) return;

    this.carrito.push({
      id_producto: this.productoSeleccionado.id_producto,
      nombre: this.productoSeleccionado.nombre,
      cantidad: this.cantidad,
      costo_unitario: this.costoUnitario
    });

    this.calcularTotal();
    this.productoSeleccionado = null;
    this.cantidad = 1;
    this.costoUnitario = 0;
  }

  calcularTotal() {
    this.totalCompra = this.carrito.reduce((sum, item) => sum + (item.cantidad * item.costo_unitario), 0);
  }

  finalizarCompra() {
    const dataCompra = {
      id_usuario: 1, // Admin por defecto
      id_proveedor: this.idProveedor,
      detalles: this.carrito
    };

    Swal.fire({
      title: '¿Registrar entrada de mercancía?',
      text: `Se sumarán los productos al stock actual`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#22c55e',
      confirmButtonText: 'Sí, ingresar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.comprasService.registrarCompra(dataCompra).subscribe({
          next: () => {
            Swal.fire('¡Éxito!', 'Stock actualizado correctamente', 'success');
            this.carrito = [];
            this.totalCompra = 0;
            this.cargarDatos(); // Recarga para ver el nuevo stock
          },
          error: (err) => Swal.fire('Error', 'No se pudo registrar la compra', 'error')
        });
      }
    });
  }

  quitarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
    this.calcularTotal();
  }
}