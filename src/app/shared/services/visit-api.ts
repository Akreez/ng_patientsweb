import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VisitApi {
  constructor(private http: HttpClient) {}

  getVisits$() {
    const url = 'http://localhost:8000/api/visits';
    return this.http.get(url);
  }
  postVisit$(visit: any) {
    const url = 'http://localhost:8000/api/visits';
    return this.http.post(url, visit);
  }
  updateVisit$(visit:any) {
    const url = `http://localhost:8000/api/visits/` + visit.id;
    return this.http.put(url, visit);
  }
  deleteVisit$(id: number) {
    const url = `http://localhost:8000/api/visits/` + id;
    return this.http.delete(url);
  }
}
