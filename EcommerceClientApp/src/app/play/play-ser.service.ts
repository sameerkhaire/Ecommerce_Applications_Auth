import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PlaySerService {

  constructor(private http:HttpClient) { }
  getPlayer(){
    return this.http.get(`${environment.appurl}/api/Play/get-players`)
  }
}
