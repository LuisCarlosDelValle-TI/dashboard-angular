import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. IMPORTAMOS ChangeDetectorRef
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProveedoresService } from './proveedores.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proveedores.html',
  styleUrls: ['./proveedores.css']
})
export class ProveedoresComponent implements OnInit {
  proveedores: any[] = [];
  proveedorForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private proveedoresService: ProveedoresService,
    private cdr: ChangeDetectorRef // 2. LO INYECTAMOS EN EL CONSTRUCTOR
  ) {
    this.proveedorForm = this.fb.group({
      empresa: ['', [Validators.required, Validators.minLength(3)]],
      contacto_nombre: ['', Validators.required],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.proveedoresService.obtenerProveedores().subscribe({
      next: (data: any) => {
        this.proveedores = data;
        this.cdr.detectChanges(); // 3. ESTA ES LA MAGIA QUE OBLIGA A LA TABLA A MOSTRARSE
      },
      error: (err: any) => console.error(err)
    });
  }

  registrarProveedor() {
    if (this.proveedorForm.invalid) {
      Swal.fire('Atención', 'Ingresa todos los datos correctamente', 'warning');
      this.proveedorForm.markAllAsTouched();
      return;
    }

    this.proveedoresService.crearProveedor(this.proveedorForm.value).subscribe({
      next: () => {
        Swal.fire('¡Éxito!', 'Proveedor registrado', 'success');
        this.proveedorForm.reset();
        this.cargarProveedores();
      },
      error: (err: any) => {
        Swal.fire('Error', 'No se pudo registrar', 'error');
      }
    });
  }

  editar(prov: any) {
    Swal.fire({
      title: 'Editar Proveedor',
      html: `
        <div style="text-align: left; font-family: 'Poppins', sans-serif;">
          <label style="font-size: 0.8rem; color: #aaa;">Empresa</label>
          <input id="swal-empresa" class="swal2-input" style="width: 90%; margin-bottom: 15px;" value="${prov.empresa}">
          
          <label style="font-size: 0.8rem; color: #aaa;">Nombre del Contacto</label>
          <input id="swal-contacto" class="swal2-input" style="width: 90%; margin-bottom: 15px;" value="${prov.contacto_nombre}">
          
          <div style="display: flex; gap: 10px; width: 95%;">
            <div style="flex: 1;">
              <label style="font-size: 0.8rem; color: #aaa;">Teléfono</label>
              <input id="swal-telefono" class="swal2-input" style="width: 100%;" value="${prov.telefono}">
            </div>
            <div style="flex: 1;">
              <label style="font-size: 0.8rem; color: #aaa;">Correo</label>
              <input id="swal-email" type="email" class="swal2-input" style="width: 100%;" value="${prov.email}">
            </div>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Guardar Cambios',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d4af37',
      preConfirm: () => {
        const empresa = (document.getElementById('swal-empresa') as HTMLInputElement).value;
        const contacto_nombre = (document.getElementById('swal-contacto') as HTMLInputElement).value;
        const telefono = (document.getElementById('swal-telefono') as HTMLInputElement).value;
        const email = (document.getElementById('swal-email') as HTMLInputElement).value;

        if (!empresa || !contacto_nombre || !telefono || !email) {
          Swal.showValidationMessage('Todos los campos son obligatorios');
          return false;
        }

        return { empresa, contacto_nombre, telefono, email };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        // Llama al servicio para actualizar
        this.proveedoresService.actualizarProveedor(prov.id_proveedor, result.value).subscribe({
          next: () => {
            Swal.fire('¡Actualizado!', 'Los datos se han guardado.', 'success');
            this.cargarProveedores();
          },
          error: (err: any) => {
            Swal.fire('Error', 'No se pudo actualizar', 'error');
          }
        });
      }
    });
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar proveedor?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'Sí, eliminar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.proveedoresService.eliminarProveedor(id).subscribe({
          next: () => {
            this.cargarProveedores();
            Swal.fire('Eliminado', '', 'success');
          },
          error: (err: any) => console.error(err)
        });
      }
    });
  }

  campoEsInvalido(campo: string) {
    return this.proveedorForm.controls[campo].errors && this.proveedorForm.controls[campo].touched;
  }
}