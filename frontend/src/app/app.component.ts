import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ToastComponent } from './components/toast/toast.component';
import { CommonModule } from '@angular/common';
import { filter, map } from 'rxjs/operators';

const PAGE_TITLES: Record<string, { title: string; icon: string }> = {
  '/dashboard':      { title: 'Tableau de bord', icon: 'bi-speedometer2' },
  '/patients':       { title: 'Patients', icon: 'bi-people' },
  '/patients/new':   { title: 'Nouveau patient', icon: 'bi-person-plus' },
  '/rendezvous':     { title: 'Rendez-vous', icon: 'bi-calendar-check' },
  '/rendezvous/new': { title: 'Nouveau rendez-vous', icon: 'bi-calendar-plus' },
  '/medecins':       { title: 'Médecins', icon: 'bi-person-badge' },
  '/medecins/new':   { title: 'Nouveau médecin', icon: 'bi-person-plus' },
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, ToastComponent, CommonModule],
  template: `
    <ng-container *ngIf="!isLoginPage; else loginLayout">
      <div class="app-wrapper">
        <app-navbar></app-navbar>
        <div class="main-content">
          <header class="topbar">
            <div class="topbar-title">
              <i class="bi" [ngClass]="pageInfo.icon"></i>
              {{ pageInfo.title }}
            </div>
            <div class="topbar-actions">
              <span style="font-size:.75rem;color:#94a3b8">
                <i class="bi bi-clock me-1"></i>{{ now | date:'EEE dd/MM/yyyy' }}
              </span>
            </div>
          </header>
          <div class="page-content">
            <router-outlet></router-outlet>
          </div>
        </div>
      </div>
    </ng-container>
    <ng-template #loginLayout>
      <router-outlet></router-outlet>
    </ng-template>
    <app-toast></app-toast>
  `
})
export class AppComponent {
  now = new Date();
  pageInfo = { title: 'Tableau de bord', icon: 'bi-speedometer2' };
  isLoginPage = false;

  constructor(router: Router) {
    router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map((e: any) => e.urlAfterRedirects as string)
    ).subscribe(url => {
      this.isLoginPage = url === '/login';
      const base = url.split('?')[0];
      const match = Object.keys(PAGE_TITLES)
        .sort((a, b) => b.length - a.length)
        .find(k => base === k || base.startsWith(k + '/'));
      this.pageInfo = match ? PAGE_TITLES[match] : { title: 'MediRDV', icon: 'bi-hospital' };
    });
  }
}
