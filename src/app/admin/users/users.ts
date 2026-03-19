import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsersService } from './users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent implements OnInit {

  // VARIABLES
  usuarios: any[] = [];
  userForm: FormGroup;

  constructor(
    private usersService: UsersService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    const emailRegex = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$';
    this.userForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.pattern(emailRegex)]],
      password: ['', [Validators.required, Validators.minLength(5)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      id_rol: [2, Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  // --- FUNCIÓN EDITAR (CORREGIDA) ---
  editar(user: any) {
    Swal.fire({
      title: 'Editar Usuario',
      html: `
      <div style="text-align: left; font-family: 'Poppins', sans-serif;">
        <label style="font-size: 0.8rem; color: #aaa;">Nombre completo</label>
        <input id="swal-nombre" class="swal2-input" style="margin: 5px 0 15px 0; width: 90%;" value="${user.nombre}">
        
        <label style="font-size: 0.8rem; color: #aaa;">Correo electrónico</label>
        <input id="swal-email" class="swal2-input" style="margin: 5px 0 15px 0; width: 90%;" value="${user.email}">
        
        <label style="font-size: 0.8rem; color: #aaa;">Teléfono</label>
        <input id="swal-tel" class="swal2-input" style="margin: 5px 0 15px 0; width: 90%;" value="${user.telefono}">
        
        <label style="font-size: 0.8rem; color: #aaa;">Rol del usuario</label>
        <select id="swal-rol" class="swal2-input" style="margin: 5px 0 15px 0; width: 90%;">
          <option value="1" ${user.rol === 'dueño' ? 'selected' : ''}>Dueño</option>
          <option value="2" ${user.rol === 'empleado' ? 'selected' : ''}>Empleado</option>
        </select>
      </div>
    `,
      showCancelButton: true,
      confirmButtonText: 'Guardar Cambios',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d4af37',
      preConfirm: () => {
        const nombre = (document.getElementById('swal-nombre') as HTMLInputElement).value;
        const email = (document.getElementById('swal-email') as HTMLInputElement).value;
        const telefono = (document.getElementById('swal-tel') as HTMLInputElement).value;
        const id_rol = (document.getElementById('swal-rol') as HTMLSelectElement).value;

        if (!nombre || !email || !telefono) {
          Swal.showValidationMessage('Todos los campos son obligatorios');
          return false;
        }
        // Retornamos el objeto limpio
        return { nombre, email, telefono, id_rol: parseInt(id_rol) };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // IMPORTANTE: Asegúrate que user.id_usuario sea SOLO el número
        const idLimpiar = user.id_usuario; 
        
        this.usersService.updateUser(idLimpiar, result.value).subscribe({
          next: () => {
            Swal.fire('¡Actualizado!', 'Los datos se han guardado.', 'success');
            this.cargarUsuarios();
          },
          error: (err) => {
            console.error('Error en PUT:', err);
            Swal.fire('Error', 'No se pudo actualizar: ' + (err.error?.error || 'Ruta no encontrada'), 'error');
          }
        });
      }
    });
  }

  // --- OTRAS FUNCIONES ---
  cargarUsuarios() {
    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.usuarios = [...data];
        this.cdr.detectChanges();
      },
      error: () => {
        Swal.fire('Error', 'No se pudieron cargar los usuarios', 'error');
      }
    });
  }

  registrarUsuario() {
    if (this.userForm.invalid) {
      Swal.fire('Formulario inválido', 'Por favor revisa los campos en rojo', 'warning');
      this.userForm.markAllAsTouched();
      return;
    }
    Swal.fire({ title: 'Guardando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
    this.usersService.createUser(this.userForm.value).subscribe({
      next: () => {
        Swal.fire('¡Éxito!', 'Usuario registrado correctamente', 'success');
        this.userForm.reset({ id_rol: 2 });
        this.cargarUsuarios();
      },
      error: (err) => {
        Swal.fire('Error al guardar', err.error?.message || 'Error de conexión', 'error');
      }
    });
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar usuario?',
      text: "Esta acción no se puede deshacer",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.usersService.deleteUser(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'El usuario ha sido borrado.', 'success');
            this.cargarUsuarios();
          },
          error: () => Swal.fire('Error', 'No se pudo eliminar', 'error')
        });
      }
    });
  }

  campoEsInvalido(campo: string) {
    return this.userForm.controls[campo].errors && this.userForm.controls[campo].touched;
  }
}