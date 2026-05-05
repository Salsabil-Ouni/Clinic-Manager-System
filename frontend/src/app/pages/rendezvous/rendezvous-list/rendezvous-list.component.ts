import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RendezvousService } from '../../../services/rendezvous.service';
import { MedecinService } from '../../../services/medecin.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-rendezvous-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './rendezvous-list.component.html',
  
})
export class RendezvousListComponent implements OnInit {
  rendezvous: any[] = [];
  medecins: any[] = [];
  filters = { dateDebut: '', dateFin: '', medecinId: '', statut: '' };
  loading = false;
  readonly today = new Date().toISOString().split('T')[0];

  constructor(
    private rdvSvc: RendezvousService,
    private medecinSvc: MedecinService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    this.medecinSvc.getAll().subscribe(r => this.medecins = r.data);
    this.load();
  }

  load() {
    this.loading = true;
    this.rdvSvc.getAll(this.filters).subscribe({
      next: r => { this.rendezvous = r.data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  resetFilters() { this.filters = { dateDebut: '', dateFin: '', medecinId: '', statut: '' }; this.load(); }

  isToday(dateStr: string): boolean {
    return new Date(dateStr).toISOString().split('T')[0] === this.today;
  }

  rowClass(statut: string): string {
    return { 'planifié': 'row-planifie', 'confirmé': 'row-confirme', 'annulé': 'row-annule', 'terminé': 'row-termine' }[statut] || '';
  }

  changeStatut(id: string, statut: string) {
    this.rdvSvc.update(id, { statut } as any).subscribe({
      next: () => { this.toast.success('Statut mis à jour'); this.load(); },
      error: () => this.toast.error('Erreur lors de la mise à jour')
    });
  }

  delete(id: string) {
    if (!confirm('Supprimer ce rendez-vous ?')) return;
    this.rdvSvc.delete(id).subscribe({
      next: () => { this.toast.success('Rendez-vous supprimé'); this.load(); },
      error: () => this.toast.error('Erreur lors de la suppression')
    });
  }
}
