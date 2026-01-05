import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Patient } from './features/patient/patient';
import { Visit } from './features/visit/visit';
import { About } from './features/about/about';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'patient', component: Patient},
    {path: 'visit', component: Visit},
    {path: 'about', component: About}
];
