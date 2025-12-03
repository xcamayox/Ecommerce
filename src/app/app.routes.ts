import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path:'',
    loadChildren:() => import('./products/features/product-shell/product.route'),
  },
  {
    path:'car', loadChildren: ()=>import('./car/car.routes') ,
  },
  {
    path:'**',
    redirectTo:''
  }
];
