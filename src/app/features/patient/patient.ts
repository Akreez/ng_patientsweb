import { Component } from '@angular/core';
import { PatientApi } from '../../shared/services/patient-api';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient',
  imports: [ReactiveFormsModule],
  templateUrl: './patient.html',
  styleUrl: './patient.css',
})
export class Patient {
  patients!: any;
  patientForm!: any;

  constructor(private api: PatientApi, private builder: FormBuilder) {}

  ngOnInit() {

    this.patientForm = this.builder.group({
      id:'',
      name: '',
      birthDate: '',
      socialNumber: '',
      phone: ''
    })
    this.getPatients();
  }

  getPatients(){
    this.api.getPatients$().subscribe({
      next: (res: any)=>{
        // console.log(res);
        this.patients = res.data
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }

  postPatient(){
    this.api.postPatient$(this.patientForm.value).subscribe({
      next: (res: any)=>{
        console.log(res);
        this.patientForm.reset();
        this.getPatients();
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }

  updatePatient(){
    this.api.updatePatient$(this.patientForm.value).subscribe({
      next: (res: any)=>{
        console.log(res);
        this.patientForm.reset();
        this.getPatients();
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }
  editPatient(patient: any) {
    this.patientForm.patchValue(patient)
  }

  cancel(){
    this.patientForm.reset();
  }

  deletePatient(id: number){
    this.api.deletePatient$(id).subscribe({
      next: (res: any)=>{
        console.log(res);
        this.getPatients();
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }
}
