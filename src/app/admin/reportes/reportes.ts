import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportesService } from './reportes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportes.html',
  styleUrls: ['../ventas/ventas.css'] // Reutilizamos tu CSS premium de ventas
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
        this.ventas = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error cargando ventas', err)
    });
  }

  verDetalle(venta: any) {
    this.reportesService.getDetalleVenta(venta.id_venta).subscribe({
      next: (detalles) => {
        // Armamos la tablita interna del modal
        let htmlDetalle = `
          <table style="width:100%; text-align:left; border-collapse: collapse; margin-top: 15px;">
            <tr style="border-bottom: 1px solid #2a3449; color: #8b9bb4; font-size: 0.9rem;">
              <th style="padding-bottom: 8px;">Joya</th>
              <th style="padding-bottom: 8px;">Cant.</th>
              <th style="padding-bottom: 8px;">Subtotal</th>
            </tr>`;
        
        detalles.forEach((item: any) => {
          htmlDetalle += `
            <tr style="border-bottom: 1px solid #2a3449; color: #fff; font-size: 0.9rem;">
              <td style="padding: 10px 0;">${item.producto}</td>
              <td style="padding: 10px 0;">${item.cantidad}</td>
              <td style="padding: 10px 0;">$${item.subtotal}</td>
            </tr>`;
        });
        htmlDetalle += `</table>`;

        // Lanzamos el SweetAlert con colores oscuros y dorados
        Swal.fire({
          title: `Ticket #${venta.id_venta}`,
          html: `
            <div style="text-align: left; font-family: 'Poppins', sans-serif;">
              <p style="margin: 0; color: #8b9bb4; font-size: 0.9rem;"><strong>Cajero:</strong> ${venta.cajero}</p>
              ${htmlDetalle}
              <h2 style="text-align: right; color: #d4af37; margin-top: 20px;">TOTAL: $${venta.total}</h2>
            </div>
          `,
          background: '#1b2130',
          color: '#ffffff',
          confirmButtonColor: '#d4af37',
          confirmButtonText: 'Cerrar Recibo',
          width: '400px'
        });
      },
      error: () => Swal.fire('Error', 'No se pudo cargar el ticket', 'error')
    });
  }
}