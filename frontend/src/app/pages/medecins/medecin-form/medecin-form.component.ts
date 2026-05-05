import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MedecinService } from '../../../services/medecin.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-medecin-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './medecin-form.component.html',
  
})
export class MedecinFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  medecinId = '';
  loading = false;
  error = '';
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  existingPhoto: string | null = null;

  specialites = ['Généraliste', 'Cardiologue', 'Pédiatre', 'Dermatologue', 'Neurologue',
    'Gynécologue', 'Ophtalmologue', 'ORL', 'Orthopédiste', 'Psychiatre', 'Radiologue', 'Autre'];

  constructor(
    private fb: FormBuilder,
    private svc: MedecinService,
    private toast: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      specialite: ['', Validators.required],
      telephone: [''],
      email: ['']
    });

    this.medecinId = this.route.snapshot.paramMap.get('id') || '';
    if (this.medecinId) {
      this.isEdit = true;
      this.svc.getById(this.medecinId).subscribe(r => {
        this.form.patchValue(r.data);
        this.existingPhoto = r.data.photo;
      });
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    if (!file.type.startsWith('image/')) { this.toast.error('Seules les images sont acceptées'); return; }
    if (file.size > 2 * 1024 * 1024) { this.toast.error('Image trop lourde (max 2 Mo)'); return; }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => this.previewUrl = reader.result as string;
    reader.readAsDataURL(file);
  }

  removePhoto() {
    this.selectedFile = null;
    this.previewUrl = null;
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;

    const fd = new FormData();
    Object.entries(this.form.value).forEach(([k, v]) => fd.append(k, v as string));
    if (this.selectedFile) fd.append('photo', this.selectedFile);

    const obs = this.isEdit ? this.svc.update(this.medecinId, fd) : this.svc.create(fd);
    obs.subscribe({
      next: () => {
        this.toast.success(this.isEdit ? 'Médecin modifié avec succès' : 'Médecin créé avec succès');
        this.router.navigate(['/medecins']);
      },
      error: e => { this.error = e.error?.message || 'Erreur'; this.loading = false; }
    });
  }

  isInvalid(f: string) { const c = this.form.get(f); return c?.invalid && c?.touched; }

  photoSrc(): string {
    if (this.previewUrl) return this.previewUrl;
    if (this.existingPhoto) return this.svc.getPhotoUrl(this.existingPhoto);
    return '';
  }
}
