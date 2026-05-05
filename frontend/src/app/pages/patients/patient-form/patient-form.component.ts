import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.component.html',
  
})
export class PatientFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  patientId = '';
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private svc: PatientService,
    private toast: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      dateNaissance: ['', Validators.required],
      telephone: ['', Validators.required],
      email: [''],
      adresse: [''],
      notes: ['']
    });

    this.patientId = this.route.snapshot.paramMap.get('id') || '';
    if (this.patientId) {
      this.isEdit = true;
      this.svc.getById(this.patientId).subscribe(r => {
        const p = r.data;
        this.form.patchValue({ ...p, dateNaissance: new Date(p.dateNaissance).toISOString().split('T')[0] });
      });
    }
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const obs = this.isEdit ? this.svc.update(this.patientId, this.form.value) : this.svc.create(this.form.value);
    obs.subscribe({
      next: () => {
        this.toast.success(this.isEdit ? 'Patient modifié avec succès' : 'Patient créé avec succès');
        this.router.navigate(['/patients']);
      },
      error: e => { this.error = e.error?.message || 'Erreur'; this.loading = false; }
    });
  }

  isInvalid(field: string) { const c = this.form.get(field); return c?.invalid && c?.touched; }
}
