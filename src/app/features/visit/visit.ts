import { Component } from '@angular/core';
import { VisitApi } from '../../shared/services/visit-api';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientApi } from '../../shared/services/patient-api';

@Component({
  selector: 'app-visit',
  imports: [ReactiveFormsModule],
  templateUrl: './visit.html',
  styleUrl: './visit.css',
})
export class Visit {
  visits!: any;
  patients!: any;
  visitForm!: any;

  constructor(private api: VisitApi, private patientApi: PatientApi , private builder: FormBuilder) {}

  ngOnInit() {
    this.visitForm = this.builder.group({
      id: '',
      patientId: '',
      diagnosis: '',
      doctor: '',
    });
    this.getVisits();
    this.getPatients();
  }

  getVisits(){
    this.api.getVisits$().subscribe({
      next: (res: any) => {
        // console.log(res);
        this.visits = res.data;
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }
  getPatients(){
    this.patientApi.getPatients$().subscribe({
      next: (res: any)=>{
        // console.log(res);
        this.patients = res.data
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }
  
  postVisit(){
    this.api.postVisit$(this.visitForm.value).subscribe({
      next: (res: any) => {
        console.log(res);
        this.visitForm.reset();
        this.getVisits();
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }

  updateVisit(){
    this.api.updateVisit$(this.visitForm.value).subscribe({
      next: (res: any) => {
        console.log(res);
        this.visitForm.reset();
        this.getVisits();
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }
  editVisit(visit:any){
    this.visitForm.patchValue(visit);
  }

  cancel(){
    this.visitForm.reset();
  }

  deleteVisit(id: number){
    this.api.deleteVisit$(id).subscribe({
      next: (res: any) => {
        console.log(res);
        this.getVisits();
      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }
}
