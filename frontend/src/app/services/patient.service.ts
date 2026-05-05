// service for managing HTTP communications with the patients API
// performs CRUD operations and search on patients with pagination
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private url = `${environment.apiUrl}/patients`;
  constructor(private http: HttpClient) {}

  // function to retrieve all patients with pagination and optional search
  getAll(search = '', page = 1, limit = 10): Observable<any> {
    let params = new HttpParams().set('page', page).set('limit', limit);
    if (search) params = params.set('search', search);
    return this.http.get<any>(this.url, { params });
  }

  // function to retrieve a specific patient by their ID
  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  // function to create a new patient in the database
  create(patient: any): Observable<any> {
    return this.http.post<any>(this.url, patient);
  }

  // function to modify the information of an existing patient
  update(id: string, patient: any): Observable<any> {
    return this.http.put<any>(`${this.url}/${id}`, patient);
  }

  // function to delete a patient from the database
  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.url}/${id}`);
  }
}
