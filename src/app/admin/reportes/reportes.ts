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
    // Solo cargamos la lista general
    this.cargarVentas();
  }

  cargarVentas() {
    this.reportesService.getVentas().subscribe({
      next: (data: any) => {
        // Aseguramos que data sea array para que la tabla no se rompa
        this.ventas = Array.isArray(data) ? data : (data.ventas || []);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error en Render:', err);
        this.ventas = [];
      }
    });
  }

  verDetalle(venta: any) {
    // Sacamos el ID puro
    const id = venta.id_venta || venta.id;
    if (!id) return;

    this.reportesService.getDetalleVenta(id).subscribe({
      next: (detalles) => {
        const lista = Array.isArray(detalles) ? detalles : [];
        let html = `<table style="width:100%; text-align:left; border-collapse: collapse;">
          <tr style="color: #8b9bb4; font-size: 0.8rem; border-bottom: 1px solid #2a3449;">
            <th>Joya</th><th>Cant.</th><th>Subtotal</th>
          </tr>`;
        
        lista.forEach((item: any) => {
          html += `<tr style="color: #fff; font-size: 0.9rem; border-bottom: 1px solid #2a3449;">
            <td style="padding: 8px 0;">${item.producto || item.nombre || 'Producto'}</td>
            <td>${item.cantidad}</td>
            <td>$${item.subtotal}</td>
          </tr>`;
        });
        html += `</table><h2 style="text-align:right; color:#d4af37;">TOTAL: $${venta.total}</h2>`;

        Swal.fire({
          title: `Ticket #${id}`,
          html: html,
          background: '#1b2130',
          color: '#fff',
          confirmButtonColor: '#d4af37'
        });
      },
      error: () => Swal.fire('Error', 'No se pudo cargar el detalle', 'error')
    });
  }
}