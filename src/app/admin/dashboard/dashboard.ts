import { Component, OnInit, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  // Estadísticas
  ventasHoy: number = 0;
  transacciones: number = 0;
  stockTotal: number = 0;
  clientesNuevos: number = 0;

  // Gráficas
  chartLineal: any;
  chartDona: any;

  // --- VARIABLES DE USUARIO DINÁMICO ---
  nombreUsuario: string = 'Usuario';
  rolUsuario: string = 'Rol';
  iniciales: string = 'US';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarUsuario(); // 1. Primero cargamos quién inició sesión
    this.cargarEstadisticas(); // 2. Luego cargamos los números y gráficas
  }

  // --- FUNCIÓN QUE LEE LA SESIÓN ---
 // --- FUNCIÓN QUE LEE LA SESIÓN (CORREGIDA) ---
  cargarUsuario() {
    // Leemos los datos sueltos que guardaste en el login.ts
    const nombreGuardado = localStorage.getItem('nombre'); 
    const rolGuardado = localStorage.getItem('rol'); 
    
    if (nombreGuardado) {
      this.nombreUsuario = nombreGuardado;
      this.rolUsuario = rolGuardado || 'Usuario'; // Por si acaso no hay rol
      
      // Magia para sacar las iniciales (Ej: Luis Carlos -> LC)
      const partesNombre = this.nombreUsuario.split(' ').filter(n => n.length > 0);
      
      if (partesNombre.length >= 2) {
        this.iniciales = partesNombre[0][0] + partesNombre[1][0]; // Toma la primera letra de las primeras dos palabras
      } else if (partesNombre.length === 1) {
        this.iniciales = partesNombre[0].substring(0, 2); // Si solo tiene un nombre, toma las 2 primeras letras
      }
      
      this.iniciales = this.iniciales.toUpperCase();
    }
  }

  cargarEstadisticas() {
    this.http.get<any>(`${environment.apiUrl}/dashboard`).subscribe({
      next: (data) => {
        this.ventasHoy = data.ventasHoy;
        this.transacciones = data.transacciones;
        this.stockTotal = data.stockTotal;
        this.clientesNuevos = data.clientesNuevos;
        this.cdr.detectChanges(); 
        
        // Llamamos a las gráficas una vez que tenemos la data
        this.renderizarGraficaVentas(data.graficaVentas);
        this.renderizarGraficaCategorias(data.graficaCategorias);
      },
      error: (err) => console.error('Error cargando dashboard', err)
    });
  }

  renderizarGraficaVentas(datosVentas: any[]) {
    const labels = datosVentas.map(d => d.dia.trim());
    const data = datosVentas.map(d => parseFloat(d.total));

    const canvas = document.getElementById('lineChart') as HTMLCanvasElement;
    if (this.chartLineal) this.chartLineal.destroy(); // Evita que se encimen si recargas

    this.chartLineal = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels.length ? labels : ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
        datasets: [{
          label: 'Ventas ($)',
          data: data.length ? data : [0, 0, 0, 0, 0, 0, 0], // Valores por defecto si no hay ventas aún
          borderColor: '#d4af37', // Tu dorado premium
          backgroundColor: 'rgba(212, 175, 55, 0.2)',
          borderWidth: 2,
          tension: 0.4, // Curva suave
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: '#2a3449' }, ticks: { color: '#8b9bb4' } },
          x: { grid: { display: false }, ticks: { color: '#8b9bb4' } }
        }
      }
    });
  }

  renderizarGraficaCategorias(datosCat: any[]) {
    const labels = datosCat.map(d => d.nombre);
    const data = datosCat.map(d => parseInt(d.total));

    const canvas = document.getElementById('pieChart') as HTMLCanvasElement;
    if (this.chartDona) this.chartDona.destroy();

    this.chartDona = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: labels.length ? labels : ['Sin Categorías'],
        datasets: [{
          data: data.length ? data : [1],
          backgroundColor: ['#d4af37', '#3b82f6', '#a855f7', '#22c55e', '#ef4444'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%', // Grosor de la dona
        plugins: {
          legend: { position: 'bottom', labels: { color: '#8b9bb4', padding: 20 } }
        }
      }
    });
  }
}