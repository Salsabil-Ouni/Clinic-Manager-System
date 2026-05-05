// service for managing HTTP communications with the doctors API
// performs CRUD (Create, Read, Update, Delete) operations on doctors
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MedecinService {
  private url = `${environment.apiUrl}/medecins`;
  constructor(private http: HttpClient) {}

  // function to retrieve all doctors from the API
  getAll(): Observable<any> {
    return this.http.get<any>(this.url);
  }

  // function to retrieve a specific doctor by their ID
  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  // function to create a new doctor with their data and optionally their photo
  create(data: FormData): Observable<any> {
    return this.http.post<any>(this.url, data);
  }

  // function to modify the information of an existing doctor
  update(id: string, data: FormData): Observable<any> {
    return this.http.put<any>(`${this.url}/${id}`, data);
  }

  // function to delete a doctor from the database
  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.url}/${id}`);
  }

  // function to construct the complete URL of a doctor's photo
  getPhotoUrl(photo: string | null): string {
    if (!photo) return '';
    return `${environment.apiUrl.replace('/api', '')}${photo}`;
  }
}
