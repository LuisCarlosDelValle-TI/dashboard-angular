import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportesService } from './reportes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportes.html',
  styleUrls: ['../ventas/ventas.css'] 
})
export class ReportesComponent implements OnInit {
  ventas: any[] = [];

  constructor(private reportesService: ReportesService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas() {
    this.reportesService.getVentas().subscribe({
      next: (data) => {
        // Aseguramos que ventas siempre sea un arreglo, incluso si la API manda un objeto
        this.ventas = Array.isArray(data) ? data : (data.ventas || []);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando ventas', err)
    });
  }

  verDetalle(venta: any) {
  // 1. Forzamos que el ID sea un número limpio, sin puntos ni espacios
  const idLimpio = Number(venta.id_venta || venta.id);

  if (!idLimpio || isNaN(idLimpio)) {
    console.error("ID no válido detectado:", venta);
    Swal.fire('Error', 'El ID de la venta no es válido', 'warning');
    return;
  }

  // 2. Llamamos al servicio pasando el número puro
  this.reportesService.getDetalleVenta(idLimpio).subscribe({
    next: (detalles) => {
      // Si el modal sale vacío, es porque 'detalles' no es un array
      // Forzamos que sea array para que el forEach no falle
      const listaDetalles = Array.isArray(detalles) ? detalles : [];

      if (listaDetalles.length === 0) {
        Swal.fire('Info', 'No hay productos en este ticket (Base de datos vacía)', 'info');
        return;
      }

      // ... Aquí sigue tu código del HTML del modal (el que ya tienes)
      let htmlDetalle = `...`; 
      // USAR listaDetalles.forEach en lugar de detalles.forEach
      listaDetalles.forEach((item: any) => { 
          // Tu código de la tabla...
      });
      
      // Lanzar el Swal.fire (el que ya tienes)...
    },
    error: (err) => {
      console.error("Error de Render:", err);
      Swal.fire('Error', 'Render no encontró el detalle (404)', 'error');
    }
  });
}
}