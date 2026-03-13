import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';



@Component({
  
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent {
  showForm = true;


  users = [
    { id: 1, email: 'admin@gmail.com' },
    { id: 2, email: 'user@test.com' }
  ];

  userForm!: FormGroup;
  editingUserId: number | null = null;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  addUser() {
    this.editingUserId = null;
    this.userForm.reset();
  }

  saveUser() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const email = this.userForm.value.email;

    if (this.editingUserId) {
      // Actualizar usuario
      this.users = this.users.map(user =>
        user.id === this.editingUserId ? { ...user, email } : user
      );
    } else {
      // Agregar nuevo usuario
      const newUser = {
        id: this.users.length + 1,
        email
      };
      this.users.push(newUser);
    }

    this.cancel();
  }

  editUser(user: any) {
    this.editingUserId = user.id;
    this.userForm.patchValue({
      email: user.email
    });
  }

  deleteUser(id: number) {
    const confirmDelete = confirm('¿Eliminar usuario?');
    if (confirmDelete) {
      this.users = this.users.filter(user => user.id !== id);
    }
  }

  cancel() {
    this.editingUserId = null;
    this.userForm.reset();
  }
}
