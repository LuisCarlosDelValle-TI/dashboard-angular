import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../products/products.service';
import { VentasService } from './ventas.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrls: ['./ventas.css']
})
export class VentasComponent implements OnInit {
  // VARIABLES DE DATOS
  productos: any[] = [];
  carrito: any[] = [];
  
  // VARIABLES DE FORMULARIO
  productoSeleccionado: any = null;
  cantidad: number = 1;
  clienteNombre: string = 'Venta Mostrador';
  
  // VARIABLES DE CÁLCULO
  totalVenta: number = 0;
  efectivoRecibido: number = 0;
  cambio: number = 0;

  constructor(
    private productsService: ProductsService,
    private ventasService: VentasService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productsService.getProducts().subscribe(data => this.productos = data);
  }

  actualizarPrecio() {
    // Si el usuario cambia el producto, reseteamos cantidad a 1 por seguridad
    this.cantidad = 1;
  }

  agregarAlCarrito() {
    if (!this.productoSeleccionado || this.cantidad < 1) {
      Swal.fire('Atención', 'Selecciona un producto y cantidad válida', 'warning');
      return;
    }

    // Validar si ya está en el carrito para sumar cantidad o si excede stock
    const itemExistente = this.carrito.find(item => item.id_producto === this.productoSeleccionado.id_producto);
    const cantidadTotal = itemExistente ? itemExistente.cantidad + this.cantidad : this.cantidad;

    if (cantidadTotal > this.productoSeleccionado.stock) {
      Swal.fire('Stock insuficiente', `Solo quedan ${this.productoSeleccionado.stock} unidades`, 'error');
      return;
    }

    if (itemExistente) {
      itemExistente.cantidad = cantidadTotal;
    } else {
      this.carrito.push({
        id_producto: this.productoSeleccionado.id_producto,
        nombre: this.productoSeleccionado.nombre,
        cantidad: this.cantidad,
        precio_unitario: this.productoSeleccionado.precio_venta
      });
    }

    this.calcularTotal();
    this.productoSeleccionado = null;
    this.cantidad = 1;
  }

  cambiarCantidad(index: number, delta: number) {
    const item = this.carrito[index];
    const nuevoValor = item.cantidad + delta;
    const prodOriginal = this.productos.find(p => p.id_producto === item.id_producto);

    if (nuevoValor >= 1 && nuevoValor <= prodOriginal.stock) {
      item.cantidad = nuevoValor;
      this.calcularTotal();
    }
  }

  quitarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
    this.calcularTotal();
  }

  vaciarCarrito() {
    this.carrito = [];
    this.efectivoRecibido = 0;
    this.calcularTotal();
  }

  calcularTotal() {
    this.totalVenta = this.carrito.reduce((sum, item) => sum + (item.cantidad * item.precio_unitario), 0);
    this.calcularCambio();
  }

  calcularCambio() {
    this.cambio = this.efectivoRecibido > 0 ? this.efectivoRecibido - this.totalVenta : 0;
  }

  finalizarVenta() {
    if (this.efectivoRecibido < this.totalVenta) {
      Swal.fire('Pago insuficiente', 'El efectivo recibido es menor al total', 'error');
      return;
    }

    const dataVenta = {
      id_usuario: 1, // Cambiar por ID real de sesión después
      cliente_nombre: this.clienteNombre,
      detalles: this.carrito
    };

    Swal.fire({
      title: '¿Confirmar venta?',
      html: `Total: <b>$${this.totalVenta}</b><br>Cambio: <b>$${this.cambio}</b>`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d4af37',
      confirmButtonText: 'Sí, cobrar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.ventasService.crearVenta(dataVenta).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Venta Exitosa!',
              text: `Entregar cambio: $${this.cambio}`,
              icon: 'success',
              confirmButtonColor: '#d4af37'
            });
            this.limpiarVenta();
            this.cargarProductos();
          },
          error: (err: any) => Swal.fire('Error', err.error?.error || 'Error al procesar venta', 'error')
        });
      }
    });
  }

  limpiarVenta() {
    this.carrito = [];
    this.totalVenta = 0;
    this.efectivoRecibido = 0;
    this.cambio = 0;
    this.clienteNombre = 'Venta Mostrador';
  }
}