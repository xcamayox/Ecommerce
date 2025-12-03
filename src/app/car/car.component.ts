import { Component, inject } from '@angular/core';
import { CarItemComponent } from './ui/car-item/car-item.component';
import { CarStateService } from '../shared/data-access/car-state.service';
import { Product, ProductItemCar } from '../shared/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-car',
  imports: [CarItemComponent, CurrencyPipe],
  templateUrl: './car.component.html',
  styles: ``,
})
export class CarComponent {
state= inject(CarStateService).state;

onRemove(id:number){
  this.state.remove(id);
}

onIncrease(product:ProductItemCar){
  this.state.update({
    product: product.product,
    quantity:product.quantity+1,
  });

}

onDecrease(product:ProductItemCar){
  this.state.update({
    ...product,
    quantity:product.quantity-1,
  });
}

}
