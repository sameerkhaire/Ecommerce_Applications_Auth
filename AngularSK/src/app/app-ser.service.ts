import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './Classes/Product';

@Injectable({
  providedIn: 'root'
})
export class AppSerService {

  constructor(private http:HttpClient) { }
  GetAllProducts():Observable<any>{
    return this.http.get<any>("https://localhost:7134/api/Product/GetAllProducts");
  }
  AddProducts(product:Product):Observable<Product>{
   return this.http.post<Product>("https://localhost:7134/api/Product/AddProducts",product)
  }
  DeleteProduct(id:number):Observable<any>{
    return this.http.delete<any>("https://localhost:7134/api/Product/DeleteProduct/"+id);
  }
   UpdatePrdouct(id:number,product:Product):Observable<any>{
    const Url= `https://localhost:7134/api/Product/UpdateProduct/${id}`
    return this.http.put<any>(Url,product);
   }
   GetIDByProduct(id:number){
    return this.http.get<any>(`https://localhost:7134/api/Product/GetProductById/${id}`);
   }
}
