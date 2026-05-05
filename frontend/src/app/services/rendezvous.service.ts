// service for managing HTTP communications with the appointments API
// performs CRUD operations on medical appointments with advanced filtering
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RendezvousService {
  private url = `${environment.apiUrl}/rendezvous`;
  constructor(private http: HttpClient) {}

  // function to retrieve appointments with filters by date, doctor or status
  getAll(filters: any = {}): Observable<any> {
    let params = new HttpParams();
    if (filters.dateDebut) params = params.set('dateDebut', filters.dateDebut);
    if (filters.dateFin) params = params.set('dateFin', filters.dateFin);
    if (filters.medecinId) params = params.set('medecinId', filters.medecinId);
    if (filters.statut) params = params.set('statut', filters.statut);
    return this.http.get<any>(this.url, { params });
  }

  // function to retrieve a specific appointment by its ID
  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  // function to retrieve all appointments of a specific patient
  getByPatient(patientId: string): Observable<any> {
    return this.http.get<any>(`${this.url}/patient/${patientId}`);
  }

  // function to create a new medical appointment
  create(rdv: any): Observable<any> {
    return this.http.post<any>(this.url, rdv);
  }

  // function to modify an existing appointment
  update(id: string, rdv: any): Observable<any> {
    return this.http.put<any>(`${this.url}/${id}`, rdv);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.url}/${id}`);
  }

  checkAvailability(medecinId: string, date: string, heure: string, excludeId?: string): Observable<any> {
    let params = new HttpParams()
      .set('medecinId', medecinId)
      .set('date', date)
      .set('heure', heure);
    if (excludeId) params = params.set('excludeId', excludeId);
    return this.http.get<any>(`${this.url}/check-availability`, { params });
  }
}
