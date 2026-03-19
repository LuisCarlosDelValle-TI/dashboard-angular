import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service'; 
import Swal from 'sweetalert2'; // <-- CAMBIO: Importamos las alertas del sistema

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  loginError: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService 
  ) {
    // <-- CAMBIO: Regex estricto para obligar formato usuario@dominio.com
    const emailRegex = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$';

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(emailRegex)]], // <-- CAMBIO: Usamos el Regex aquí
      password: ['', [Validators.required]]
    });
  }

  submit() {
    // <-- CAMBIO: Alerta si el formulario es inválido o el correo está mal escrito
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      Swal.fire({
        icon: 'warning',
        title: 'Datos incorrectos',
        text: 'Por favor ingresa un correo válido y tu contraseña.'
      });
      return;
    }

    // <-- CAMBIO: Mensaje de carga mientras espera la API
    Swal.fire({ title: 'Iniciando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => { 
        // Tu lógica original intacta
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('rol', res.usuario.rol);
        localStorage.setItem('nombre', res.usuario.nombre);

        this.loginError = false;

        // <-- CAMBIO: Alerta de éxito antes de moverlo de pantalla
        Swal.fire({
          icon: 'success',
          title: `¡Bienvenido, ${res.usuario.nombre}!`,
          showConfirmButton: false,
          timer: 1500
        }).then(() => {
          // Tu redirección original intacta
          if (res.usuario.rol === 'dueño') {
            this.router.navigate(['/admin/dashboard']);
          } else {
            this.router.navigate(['/admin/products']); 
          }
        });
      },
      error: (err: any) => {
        // Tu lógica original intacta
        this.loginError = true;
        this.errorMessage = err.error?.error || 'Error al iniciar sesión';

        // <-- CAMBIO: Alerta de error del sistema
        Swal.fire({
          icon: 'error',
          title: 'Acceso denegado',
          text: this.errorMessage
        });
      }
    });
  }

  // <-- CAMBIO OPCIONAL: Función por si quieres poner el borde rojo en tu HTML
  campoEsInvalido(campo: string) {
    return this.loginForm.controls[campo].errors && this.loginForm.controls[campo].touched;
  }
}