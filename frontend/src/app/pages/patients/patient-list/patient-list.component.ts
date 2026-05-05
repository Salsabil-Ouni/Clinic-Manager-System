import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../services/patient.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './patient-list.component.html',
  
})
export class PatientListComponent implements OnInit {
  patients: any[] = [];
  search = '';
  page = 1;
  totalPages = 1;
  total = 0;
  loading = false;

  constructor(private svc: PatientService, private toast: ToastService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.getAll(this.search, this.page).subscribe({
      next: r => { this.patients = r.data; this.total = r.total; this.totalPages = r.pages; this.loading = false; },
      error: () => this.loading = false
    });
  }

  onSearch() { this.page = 1; this.load(); }

  delete(id: string, nom: string, prenom: string) {
    if (!confirm(`Supprimer ${prenom} ${nom} ?`)) return;
    this.svc.delete(id).subscribe({
      next: () => { this.toast.success(`Patient ${prenom} ${nom} supprimé`); this.load(); },
      error: () => this.toast.error('Erreur lors de la suppression')
    });
  }

  goTo(p: number) { this.page = p; this.load(); }
}
