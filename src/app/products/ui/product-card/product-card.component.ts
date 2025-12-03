import { Component, input, output } from '@angular/core';
import { Product } from '../../../shared/interfaces/product.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styles: ``,
})
export class ProductCardComponent {
 product= input.required<Product>();

addToCar=output<Product>();

add(event:Event){
  event.stopPropagation();
  event.preventDefault();
  this.addToCar.emit(this.product());
}

}
