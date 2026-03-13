import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  // EXISTENTES
  totalUsers = 10;
  totalProducts = 5;

  // 🔥 NUEVO – VENTAS
  salesToday = 3500;      // Ventas del día
  salesMonth = 48200;     // Ventas del mes
  productsSold = 96;      // Productos vendidos

}
