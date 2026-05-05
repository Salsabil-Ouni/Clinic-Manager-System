import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { RendezvousService } from '../../../services/rendezvous.service';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-detail.component.html',
  
})
export class PatientDetailComponent implements OnInit {
  patient: any = null;
  rendezvous: any[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private patientSvc: PatientService,
    private rdvSvc: RendezvousService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.patientSvc.getById(id).subscribe(r => {
      this.patient = r.data;
      this.loading = false;
    });
    this.rdvSvc.getByPatient(id).subscribe(r => this.rendezvous = r.data);
  }

  deleteRdv(id: string) {
    if (!confirm('Supprimer ce rendez-vous ?')) return;
    this.rdvSvc.delete(id).subscribe(() => {
      this.rendezvous = this.rendezvous.filter((r: any) => r._id !== id);
    });
  }
}
