import { Component, inject } from '@angular/core';
import { ProductsService } from '../../data-access/products.service';
import { ProductsStateService } from '../../data-access/products-state.service';
import { ProductCardComponent } from '../../ui/product-card/product-card.component';
import { CarStateService } from '../../../shared/data-access/car-state.service';
import { Product } from '../../../shared/interfaces/product.interface';

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styles: ``,
  providers:[ProductsStateService],
})
export default class ProductListComponent {

productsState=inject(ProductsStateService);
carState= inject(CarStateService).state;

changePage(){
  const page = this.productsState.state.page()+1;
  this.productsState.changePage$.next(page);
}

addToCar(product:Product){
this.carState.add({
  product,
  quantity:1,
});
}


}
