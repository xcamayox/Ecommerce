import { inject, Injectable, effect, Signal } from '@angular/core';
import { ProductItemCar } from '../interfaces/product.interface';
import { signalSlice } from "ngxtension/signal-slice";
import { StorageService } from "./storage.service";
import { map, Observable } from "rxjs";
import { ReturnStatement } from '@angular/compiler';

interface State{
  products: ProductItemCar[];
  loaded:boolean;
}

@Injectable({
  providedIn:'root'
})
export class CarStateService{

  private _storageService=inject(StorageService)
/*
  constructor() {
  // ...
  effect(() => {
    // Esto se dispara cada vez que una señal que lee, como 'state.count', cambia.
    console.log('El nuevo contador del carrito es:', this.state.count());
  });
}
*/
private initialState:State={
  products:[],
  loaded:false,
};

loadProducts$= this._storageService
.loadProducts()
.pipe( map((products) => ({products, loaded:true})));


state=signalSlice({
  initialState:this.initialState,
  sources:[this.loadProducts$],
  selectors:(state) => ({
    count:() =>
       state().products.reduce((acc, product) => acc +product.quantity,0),
    price: () => {
      return state().products.reduce((acc, product) => acc + product.product.price * product.quantity, 0);
    },
  }),
  actionSources:{
    add:(state, action$:Observable<ProductItemCar>) =>
      action$.pipe(map((product) => this.add(state, product))),
    remove:(state, actions$:Observable<number>)=>
      actions$.pipe(map((id) => this.remove(state, id))),
    update:(state, action$:Observable<ProductItemCar>) =>
      action$.pipe(map((product) => this.update(state, product))),
  },
  effects:(state) => ({
    load:() => {
      this._storageService.saveProducts(state().products);
    }
  })
});

private remove(state:Signal<State>, id:number){
  return{
    products:state().products.filter((product) => product.product.id !==id),
  };
}

private update(state:Signal<State>, product:ProductItemCar){
  const products = state().products.map((productInCar) =>{
    if(productInCar.product.id=== product.product.id){
      return{...productInCar, quantity:product.quantity};
    }
    return productInCar;
  });
  return {products}

}


private add(state:Signal<State>, product:ProductItemCar){
  const isInCar= state().products.find(
    (productInCart) => productInCart.product.id===product.product.id,
  );

  if(!isInCar){
    return {
      products:[...state().products, {...product,quantity:1}],
    };
  }

  isInCar.quantity+=1;
  return{
    products:[...state().products],
  };
}

private add_bckp(state: Signal<State>, product: ProductItemCar): Partial<State> {
  const currentProducts = state().products;
  const existingProduct = currentProducts.find(
    (productInCart) => productInCart.product.id === product.product.id,
  );

  if (!existingProduct) {
    // Caso 1: Producto nuevo (INMUTABLE y CORRECTO)
    // 1. Crea un nuevo ítem con quantity: 1.
    // 2. Crea un nuevo array, agregando el nuevo ítem.
    return {
      products: [...currentProducts, { ...product, quantity: 1 }],
    };
  }

  // Caso 2: El producto ya existe (DEBE SER INMUTABLE)
  const newProducts = currentProducts.map((item) => {
    // Si encontramos el producto existente:
    if (item.product.id === product.product.id) {
      // 1. Devolvemos un NUEVO objeto de ítem con la cantidad actualizada.
      return { ...item, quantity: item.quantity + 1 };
    }
    // 2. Si no es el producto, devolvemos el ítem original sin cambios.
    return item;
  });

  // 3. Devolvemos el NUEVO array de productos.
  return {
    products: newProducts,
  };
}



}
