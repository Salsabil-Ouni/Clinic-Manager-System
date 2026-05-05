import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MedecinService } from '../../../services/medecin.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-medecin-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './medecin-list.component.html',
  
})
export class MedecinListComponent implements OnInit {
  allMedecins: any[] = [];
  medecins: any[] = [];
  specialites: string[] = [];
  selectedSpecialite = '';
  loading = false;

  constructor(private svc: MedecinService, private toast: ToastService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: r => {
        this.allMedecins = r.data;
        this.specialites = [...new Set(r.data.map((m: any) => m.specialite))].sort() as string[];
        this.applyFilter();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  applyFilter() {
    this.medecins = this.selectedSpecialite
      ? this.allMedecins.filter(m => m.specialite === this.selectedSpecialite)
      : this.allMedecins;
  }

  delete(id: string, nom: string) {
    if (!confirm(`Supprimer Dr. ${nom} ?`)) return;
    this.svc.delete(id).subscribe({
      next: () => { this.toast.success(`Dr. ${nom} supprimé`); this.load(); },
      error: () => this.toast.error('Erreur lors de la suppression')
    });
  }

  photoUrl(photo: string | null | undefined): string {
    return photo ? this.svc.getPhotoUrl(photo) : '';
  }
}
