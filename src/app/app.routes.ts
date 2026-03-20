import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './auth/login/login';

// Layout
import { LayoutComponent } from './admin/layout/layout';

// Admin pages
import { DashboardComponent } from './admin/dashboard/dashboard';
import { VentasComponent } from './admin/ventas/ventas';
import { UsersComponent } from './admin/users/users';
import { ProductsComponent } from './admin/products/products';
import { ReportComponent } from './admin/report/report'; // ⭐ NUEVO

export const routes: Routes = [

  // Login
  { path: '', component: LoginComponent },

  // Panel administrativo con layout
  {
    path: 'admin',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'ventas', component: VentasComponent },
      { path: 'users', component: UsersComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'report', component: ReportComponent }, // ⭐ NUEVA RUTA
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Cualquier otra ruta
  { path: '**', redirectTo: '' }
];