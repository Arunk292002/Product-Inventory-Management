import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  URL = 'http://localhost:3001/api/products'

  constructor(private http:HttpClient) { }

  getProduct(){
    return this.http.get(this.URL);
  }

  postProduct(productData:{
    productCode:string,
    productName:string,
    category:string,
    price:number
  }){
    return this.http.post(this.URL,productData);
  }

  deleteProduct(productId:string){
    return this.http.delete(`${this.URL}/${productId}`);
  }

  putProduct(productId:string,product:any){
    return this.http.put(`${this.URL}/${productId}`,product);
  }
}
