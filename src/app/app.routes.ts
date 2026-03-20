import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './auth/login/login';

// Layout
import { LayoutComponent } from './admin/layout/layout';

// Admin pages
import { DashboardComponent } from './admin/dashboard/dashboard';
import { VentasComponent } from './admin/ventas/ventas';
import { ComprasComponent } from './admin/compras/compras';
import { UsersComponent } from './admin/users/users';
import { ProductsComponent } from './admin/products/products';
import { ProveedoresComponent } from './admin/proveedores/proveedores';
import { ReportComponent } from './admin/report/report'; 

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
      { path: 'compras', component: ComprasComponent },
      { path: 'users', component: UsersComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'report', component: ReportComponent }, // ⭐ NUEVA RUTA
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Cualquier otra ruta
  { path: '**', redirectTo: '' }
];