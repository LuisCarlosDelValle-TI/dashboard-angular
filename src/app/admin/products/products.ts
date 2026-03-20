import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductsService } from './products.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
  productos: any[] = [];
  categorias: any[] = [];
  productForm: FormGroup;

  constructor(
    private productsService: ProductsService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    // Formulario horizontal de la parte superior
    this.productForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: [''],
      precio_venta: [null, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      id_categoria: [null, Validators.required],
      imagen_url: [''] // Campo para Cloudinary
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos() {
    this.productsService.getCategories().subscribe(cats => this.categorias = cats);
    this.productsService.getProducts().subscribe(data => {
      this.productos = data;
      this.cdr.detectChanges();
    });
  }

  // Solo reemplaza la función registrarProducto dentro de tu archivo .ts
registrarProducto() {
  if (this.productForm.invalid) {
    Swal.fire('Atención', 'Llena todos los campos correctamente', 'warning');
    this.productForm.markAllAsTouched();
    return;
  }

  // Preparamos los datos asegurando que imagen_url no sea undefined
  const datosForm = {
    ...this.productForm.value,
    imagen_url: this.productForm.value.imagen_url || null,
    id_usuario_accion: 1, // Simulando sesión
    nombre_empleado: 'Luis Carlos'
  };

  Swal.fire({ title: 'Guardando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

  this.productsService.createProduct(datosForm).subscribe({
    next: () => {
      Swal.fire('¡Éxito!', 'Producto registrado correctamente', 'success');
      this.productForm.reset({ stock: 0, id_categoria: null, imagen_url: '' });
      this.cargarDatos();
    },
    error: (err) => {
      Swal.fire('Error', err.error?.error || 'No se pudo registrar', 'error');
    }
  });
}

  editar(prod: any) {
    const catOptions = this.categorias.map(c => 
      `<option value="${c.id_categoria}" ${c.id_categoria === prod.id_categoria ? 'selected' : ''}>${c.nombre}</option>`
    ).join('');

    Swal.fire({
      title: 'Editar Producto',
      html: `
        <div style="text-align: left; font-family: 'Poppins', sans-serif;">
          <label style="font-size: 0.8rem; color: #aaa;">Nombre de la joya</label>
          <input id="swal-nombre" class="swal2-input" style="width: 90%; margin-bottom: 15px;" value="${prod.nombre}">
          
          <label style="font-size: 0.8rem; color: #aaa;">Link de la Imagen (Cloudinary)</label>
          <input id="swal-img" class="swal2-input" style="width: 90%; margin-bottom: 15px;" value="${prod.imagen_url || ''}">
          
          <div style="display: flex; gap: 10px; width: 95%;">
            <div style="flex: 1;">
              <label style="font-size: 0.8rem; color: #aaa;">Precio ($)</label>
              <input id="swal-precio" type="number" class="swal2-input" style="width: 100%;" value="${prod.precio_venta}">
            </div>
            <div style="flex: 1;">
              <label style="font-size: 0.8rem; color: #aaa;">Stock</label>
              <input id="swal-stock" type="number" class="swal2-input" style="width: 100%;" value="${prod.stock}">
            </div>
          </div>
          
          <label style="font-size: 0.8rem; color: #aaa; margin-top: 15px; display: block;">Categoría</label>
          <select id="swal-cat" class="swal2-input" style="width: 90%;">${catOptions}</select>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Guardar Cambios',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d4af37',
      preConfirm: () => {
        const nombre = (document.getElementById('swal-nombre') as HTMLInputElement).value;
        const imagen_url = (document.getElementById('swal-img') as HTMLInputElement).value;
        const precio = (document.getElementById('swal-precio') as HTMLInputElement).value;
        const stock = (document.getElementById('swal-stock') as HTMLInputElement).value;
        const id_categoria = (document.getElementById('swal-cat') as HTMLSelectElement).value;

        if (!nombre || !precio || !stock) {
          Swal.showValidationMessage('Nombre, Precio y Stock son requeridos');
          return false;
        }

        return {
          nombre,
          imagen_url,
          precio_venta: parseFloat(precio),
          stock: parseInt(stock),
          id_categoria: parseInt(id_categoria),
          descripcion: prod.descripcion // Mantenemos la descripción original
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.productsService.updateProduct(prod.id_producto, result.value).subscribe({
          next: () => {
            Swal.fire('¡Actualizado!', 'Los datos se han guardado.', 'success');
            this.cargarDatos();
          },
          error: (err) => {
            Swal.fire('Error', 'No se pudo actualizar: ' + (err.error?.error || 'Error de servidor'), 'error');
          }
        });
      }
    });
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Eliminar producto?',
      text: "Esta acción no se puede deshacer",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productsService.deleteProduct(id).subscribe({
          next: () => {
            Swal.fire('Eliminado', 'El producto ha sido borrado.', 'success');
            this.cargarDatos();
          },
          error: () => Swal.fire('Error', 'No se pudo eliminar el producto', 'error')
        });
      }
    });
  }

  campoEsInvalido(campo: string) {
    return this.productForm.controls[campo].errors && this.productForm.controls[campo].touched;
  }
}