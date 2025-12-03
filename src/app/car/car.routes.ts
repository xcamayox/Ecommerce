import { Routes } from '@angular/router';


export default [
{
  path:'',
  loadComponent:() => import('./car.component').then(m => m.CarComponent)  ,
},

] as Routes;
