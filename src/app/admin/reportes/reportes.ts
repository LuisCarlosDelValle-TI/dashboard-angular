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
        // Esto evita que la tabla se vea vacía si la API cambia el formato
        this.ventas = Array.isArray(data) ? data : (data.ventas || []);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando ventas:', err);
      }
    });
  }

  verDetalle(venta: any) {
    // Buscamos el ID en cualquier propiedad posible
    const id = venta.id_venta || venta.id || venta.ID;

    if (!id) {
      Swal.fire('Error', 'No se encontró el ID de esta venta', 'warning');
      return;
    }

    this.reportesService.getDetalleVenta(id).subscribe({
      next: (detalles) => {
        const lista = Array.isArray(detalles) ? detalles : [];
        
        let htmlDetalle = `<table style="width:100%; text-align:left; border-collapse: collapse; margin-top: 15px;">
            <tr style="border-bottom: 1px solid #2a3449; color: #8b9bb4; font-size: 0.9rem;">
              <th style="padding-bottom: 8px;">Joya</th>
              <th style="padding-bottom: 8px;">Cant.</th>
              <th style="padding-bottom: 8px;">Subtotal</th>
            </tr>`;
        
        lista.forEach((item: any) => {
          htmlDetalle += `<tr style="border-bottom: 1px solid #2a3449; color: #fff; font-size: 0.9rem;">
              <td style="padding: 10px 0;">${item.producto || item.nombre || 'Producto'}</td>
              <td style="padding: 10px 0;">${item.cantidad}</td>
              <td style="padding: 10px 0;">$${item.subtotal}</td>
            </tr>`;
        });
        htmlDetalle += `</table>`;

        Swal.fire({
          title: `Ticket #${id}`,
          html: `<div style="text-align: left; font-family: 'Poppins', sans-serif;">
              <p style="margin: 0; color: #8b9bb4; font-size: 0.9rem;"><strong>Cajero:</strong> ${venta.cajero || 'Luis Carlos'}</p>
              ${htmlDetalle}
              <h2 style="text-align: right; color: #d4af37; margin-top: 20px;">TOTAL: $${venta.total}</h2>
            </div>`,
          background: '#1b2130',
          color: '#ffffff',
          confirmButtonColor: '#d4af37',
          confirmButtonText: 'Cerrar Recibo',
          width: '400px'
        });
      },
      error: (err) => {
        console.error("Error en el ticket:", err);
        Swal.fire('Error', 'Render no respondió al detalle del ticket', 'error');
      }
    });
  }
}