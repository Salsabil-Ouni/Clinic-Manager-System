import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },

  { path: 'dashboard', canActivate: [authGuard], loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },

  { path: 'patients', canActivate: [authGuard], loadComponent: () => import('./pages/patients/patient-list/patient-list.component').then(m => m.PatientListComponent) },
  { path: 'patients/new', canActivate: [authGuard], loadComponent: () => import('./pages/patients/patient-form/patient-form.component').then(m => m.PatientFormComponent) },
  { path: 'patients/:id', canActivate: [authGuard], loadComponent: () => import('./pages/patients/patient-detail/patient-detail.component').then(m => m.PatientDetailComponent) },
  { path: 'patients/:id/edit', canActivate: [authGuard], loadComponent: () => import('./pages/patients/patient-form/patient-form.component').then(m => m.PatientFormComponent) },

  { path: 'rendezvous', canActivate: [authGuard], loadComponent: () => import('./pages/rendezvous/rendezvous-list/rendezvous-list.component').then(m => m.RendezvousListComponent) },
  { path: 'rendezvous/new', canActivate: [authGuard], loadComponent: () => import('./pages/rendezvous/rendezvous-form/rendezvous-form.component').then(m => m.RendezvousFormComponent) },
  { path: 'rendezvous/:id/edit', canActivate: [authGuard], loadComponent: () => import('./pages/rendezvous/rendezvous-form/rendezvous-form.component').then(m => m.RendezvousFormComponent) },

  { path: 'medecins', canActivate: [authGuard], loadComponent: () => import('./pages/medecins/medecin-list/medecin-list.component').then(m => m.MedecinListComponent) },
  { path: 'medecins/new', canActivate: [authGuard], loadComponent: () => import('./pages/medecins/medecin-form/medecin-form.component').then(m => m.MedecinFormComponent) },
  { path: 'medecins/:id/edit', canActivate: [authGuard], loadComponent: () => import('./pages/medecins/medecin-form/medecin-form.component').then(m => m.MedecinFormComponent) }
];
