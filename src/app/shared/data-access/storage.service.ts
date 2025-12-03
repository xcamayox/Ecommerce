import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { ProductItemCar } from "../interfaces/product.interface";

@Injectable({
  providedIn:'root'
})
export class StorageService{
  loadProducts():Observable<ProductItemCar[]>{
    const rawProducts=localStorage.getItem('products');
    return of(rawProducts? JSON.parse(rawProducts):[]);
  }

  saveProducts(products:ProductItemCar[]):void{
    localStorage.setItem('products', JSON.stringify(products));
  }
}
