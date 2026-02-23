import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductoDto } from './ProductoDto';
import {environment} from '../../../../environment'

@Injectable({
  providedIn: 'root',
})
export class ProductosService {

  urlbase=environment.UrlBase;
  http=inject(HttpClient);


  ObtenerProductos(){
    return this.http.get<ProductoDto[]>(`${this.urlbase}/products`)
  }

  ObtenerProductoPorId(id : number | null){
    return this.http.get<ProductoDto>(`${this.urlbase}/products/${id}`)
  }
  
}
