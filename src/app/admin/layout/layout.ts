import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2'; // <-- No olvides importar SweetAlert

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class LayoutComponent {

  constructor(private router: Router) {}

  logout() {
    // 1. Obtenemos el nombre guardado en el login antes de borrarlo
    const nombreUsuario = localStorage.getItem('nombre') || 'Usuario';

    // 2. Mostramos la alerta de despedida personalizada
    Swal.fire({
      title: `¡Hasta luego, ${nombreUsuario}!`,
      text: 'Cerrando tu sesión en Joytec...',
      icon: 'info',
      timer: 2000, // La alerta dura 2 segundos
      timerProgressBar: true,
      showConfirmButton: false,
      background: '#1b2130', // Fondo oscuro para que combine con tu Dashboard
      color: '#ffffff',      // Texto blanco
      iconColor: '#d4af37'   // El icono en color dorado premium
    }).then(() => {
      // 3. Una vez que termina la alerta, limpiamos el almacenamiento
      localStorage.clear();

      // 4. Redirigimos al login
      this.router.navigate(['/login']);
    });
  }
}