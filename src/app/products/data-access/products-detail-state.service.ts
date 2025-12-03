import { inject, Injectable, signal } from "@angular/core";
import { Product } from "../../shared/interfaces/product.interface";
import { ProductsService } from "./products.service";
import { signalSlice } from "ngxtension/signal-slice";
import { map, Observable, switchMap } from "rxjs";



interface State {
  product:Product | null;
  status:'loading'| 'success' |'error';
}

@Injectable()
export class ProductsDetailStateService{
private prodService= inject(ProductsService);

private initialState: State={
product: null,
status:'loading' as const,
};

state= signalSlice({
  initialState:this.initialState,
  actionSources:{
    getById:(_state, $:Observable<string>)=> $.pipe(
      switchMap((id)=> this.prodService.getProductById(id)),
      map((data) => ({product:data , status:'success' as const})),
    )
  }
})

}
