import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ItemServiceService {
   Url="https://localhost:7134/api/Product/GetAllProducts";
  constructor(private http:HttpClient) { }
  getProducts():Observable<any>{
    // return this.http.get(`${environment.appurl}/api/Product/GetAllProducts`)
    return this.http.get<any>(this.Url)
  }
}
