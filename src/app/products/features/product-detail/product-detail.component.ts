import { Component, effect, inject, input } from '@angular/core';
import { ProductsDetailStateService } from '../../data-access/products-detail-state.service';
import { CurrencyPipe } from '@angular/common';
import { CarStateService } from '../../../shared/data-access/car-state.service';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styles: ``,
  providers:[ProductsDetailStateService]
})
export default class ProductDetailComponent {

  prodDetailState= inject(ProductsDetailStateService).state;
  carState = inject(CarStateService).state;
  id=input.required<string>();

constructor(){
  effect(()=>{
    this.prodDetailState.getById(this.id());
  })
}


addToCar(){
  this.carState.add({
    product:this.prodDetailState.product()!,
    quantity:1,
  })
}

}
