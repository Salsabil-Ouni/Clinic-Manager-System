import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar" [class.open]="open">
      <div class="sidebar-logo d-flex align-items-center gap-2">
        <div class="logo-icon"><i class="bi bi-heart-pulse-fill"></i></div>
        <div>
          <div class="logo-text">MediRDV</div>
          <div class="logo-sub">Gestion médicale</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-label">Navigation</div>
        <a class="nav-link" routerLink="/dashboard" routerLinkActive="active" (click)="open=false">
          <i class="bi bi-speedometer2"></i><span>Tableau de bord</span>
        </a>
        <a class="nav-link" routerLink="/patients" routerLinkActive="active" (click)="open=false">
          <i class="bi bi-people"></i><span>Patients</span>
        </a>
        <a class="nav-link" routerLink="/rendezvous" routerLinkActive="active" (click)="open=false">
          <i class="bi bi-calendar-check"></i><span>Rendez-vous</span>
        </a>
        <a class="nav-link" routerLink="/medecins" routerLinkActive="active" (click)="open=false">
          <i class="bi bi-person-badge"></i><span>Médecins</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="d-flex align-items-center gap-2 mb-2">
          <div class="avatar avatar-sm av-teal">
            <i class="bi bi-person-fill"></i>
          </div>
          <div style="flex:1;min-width:0">
            <div style="color:#cbd5e1;font-size:.75rem;font-weight:600;text-transform:capitalize">
              {{ user?.username || 'Utilisateur' }}
            </div>
            <div style="font-size:.68rem;color:#475569;text-transform:capitalize">{{ user?.role || '' }}</div>
          </div>
        </div>
        <button class="btn btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
                style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:#94a3b8;font-size:.75rem"
                (click)="logout()">
          <i class="bi bi-box-arrow-right"></i> Se déconnecter
        </button>
      </div>
    </aside>

    <div class="position-fixed top-0 start-0 w-100 h-100"
         style="background:rgba(0,0,0,.5);z-index:1039"
         *ngIf="open" (click)="open=false"></div>
  `,
  styles: ``
})
export class NavbarComponent {
  open = false;
  user: any;

  constructor(private auth: AuthService) {
    this.user = this.auth.getUser();
  }

  logout() {
    this.auth.logout();
  }
}
