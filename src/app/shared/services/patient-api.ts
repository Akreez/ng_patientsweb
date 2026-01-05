import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PatientApi {
  constructor(private http: HttpClient) {}

  getPatients$(){
    const url = 'http://localhost:8000/api/patients';
    return this.http.get(url);
  }
  postPatient$(patient: any){
    const url = 'http://localhost:8000/api/patients';
    return this.http.post(url, patient);
  }
  updatePatient$(patient: any){
    const url = `http://localhost:8000/api/patients/`+patient.id;
    return this.http.put(url, patient);
  }
  deletePatient$(id: number){
    const url = `http://localhost:8000/api/patients/`+id;
    return this.http.delete(url);
  }
}
