import { Component, input, output } from '@angular/core';
import { ProductItemCar } from '../../../shared/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-car-item',
  imports: [CurrencyPipe],
  templateUrl: './car-item.component.html',
  styleUrl: './car-item.component.scss',
})
export class CarItemComponent {


productCartItem= input.required<ProductItemCar>();

onRemove= output<number>();
onIncrease= output<ProductItemCar>();
onDecrease= output<ProductItemCar>();

}
