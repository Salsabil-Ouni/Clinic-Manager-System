import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription, combineLatest, debounceTime, distinctUntilChanged } from 'rxjs';
import { RendezvousService } from '../../../services/rendezvous.service';
import { PatientService } from '../../../services/patient.service';
import { MedecinService } from '../../../services/medecin.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-rendezvous-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './rendezvous-form.component.html',
  
})
export class RendezvousFormComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  isEdit = false;
  rdvId = '';
  patients: any[] = [];
  medecins: any[] = [];
  loading = false;
  error = '';
  availabilityWarning = '';
  private availabilitySub?: Subscription;

  constructor(
    private fb: FormBuilder,
    private rdvSvc: RendezvousService,
    private patientSvc: PatientService,
    private medecinSvc: MedecinService,
    private toast: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      patient: ['', Validators.required],
      medecin: ['', Validators.required],
      date: ['', Validators.required],
      heure: ['', Validators.required],
      motif: ['', Validators.required],
      statut: ['planifié'],
      notes: ['']
    });

    this.patientSvc.getAll('', 1, 100).subscribe(r => this.patients = r.data);
    this.medecinSvc.getAll().subscribe(r => this.medecins = r.data);

    this.availabilitySub = combineLatest([
      this.form.get('medecin')!.valueChanges,
      this.form.get('date')!.valueChanges,
      this.form.get('heure')!.valueChanges
    ]).pipe(debounceTime(400), distinctUntilChanged()).subscribe(([medecinId, date, heure]) => {
      this.availabilityWarning = '';
      if (!medecinId || !date || !heure) return;
      this.rdvSvc.checkAvailability(medecinId, date, heure, this.rdvId || undefined).subscribe(r => {
        if (!r.available) {
          const p = r.conflict?.patient;
          this.availabilityWarning = p
            ? `Ce médecin a déjà un rendez-vous à cette heure avec ${p.prenom} ${p.nom}.`
            : 'Ce médecin est déjà occupé à cette heure.';
        }
      });
    });

    const prePatient = this.route.snapshot.queryParamMap.get('patientId');
    if (prePatient) this.form.patchValue({ patient: prePatient });

    this.rdvId = this.route.snapshot.paramMap.get('id') || '';
    if (this.rdvId) {
      this.isEdit = true;
      this.rdvSvc.getById(this.rdvId).subscribe(r => {
        const rdv = r.data;
        this.form.patchValue({
          patient: rdv.patient?._id || rdv.patient,
          medecin: rdv.medecin?._id || rdv.medecin,
          date: new Date(rdv.date).toISOString().split('T')[0],
          heure: rdv.heure, motif: rdv.motif, statut: rdv.statut, notes: rdv.notes
        });
      });
    }
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const obs = this.isEdit ? this.rdvSvc.update(this.rdvId, this.form.value) : this.rdvSvc.create(this.form.value);
    obs.subscribe({
      next: () => {
        this.toast.success(this.isEdit ? 'Rendez-vous modifié avec succès' : 'Rendez-vous créé avec succès');
        this.router.navigate(['/rendezvous']);
      },
      error: e => { this.error = e.error?.message || 'Erreur'; this.loading = false; }
    });
  }

  isInvalid(f: string) { const c = this.form.get(f); return c?.invalid && c?.touched; }

  ngOnDestroy() { this.availabilitySub?.unsubscribe(); }
}
