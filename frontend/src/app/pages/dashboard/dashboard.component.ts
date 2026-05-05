import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { RendezvousService } from '../../services/rendezvous.service';
import { MedecinService } from '../../services/medecin.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  stats = { patients: 0, rendezvous: 0, medecins: 0, today: 0 };
  statutCounts = { planifié: 0, confirmé: 0, annulé: 0, terminé: 0 };
  upcomingRdv: any[] = [];
  rdvError = '';
  readonly today = new Date().toISOString().split('T')[0];

  constructor(
    private patientSvc: PatientService,
    private rdvSvc: RendezvousService,
    private medecinSvc: MedecinService
  ) {}

  ngOnInit() {
    this.patientSvc.getAll('', 1, 1).subscribe(r => this.stats.patients = r.total);
    this.medecinSvc.getAll().subscribe(r => this.stats.medecins = r.data.length);

    this.rdvSvc.getAll({}).subscribe({
      next: r => {
        const all = r.data as any[];
        this.stats.rendezvous = all.length;
        this.stats.today = all.filter((x: any) =>
          new Date(x.date).toISOString().split('T')[0] === this.today
        ).length;
        this.statutCounts = {
          planifié: all.filter((x: any) => x.statut === 'planifié').length,
          confirmé: all.filter((x: any) => x.statut === 'confirmé').length,
          annulé: all.filter((x: any) => x.statut === 'annulé').length,
          terminé: all.filter((x: any) => x.statut === 'terminé').length,
        };
        this.upcomingRdv = all
          .filter((x: any) => x.date.slice(0, 10) >= this.today && x.statut !== 'annulé')
          .slice(0, 5);
      },
      error: e => this.rdvError = e.message || 'Erreur lors du chargement des rendez-vous'
    });
  }

  isToday(dateStr: string): boolean {
    return new Date(dateStr).toISOString().split('T')[0] === this.today;
  }

  rowClass(statut: string): string {
    return { 'planifié': 'row-planifie', 'confirmé': 'row-confirme', 'annulé': 'row-annule', 'terminé': 'row-termine' }[statut] || '';
  }
}
