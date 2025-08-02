import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Register } from '../Shared/Models/Register';
import { environment } from 'src/environments/environment.development';
import { Login } from '../Shared/Models/Login';
import { User } from '../Shared/Models/User';
import { map, of, ReplaySubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AacountService {
  private userSource=new ReplaySubject<User|null>(1);
  user$=this.userSource.asObservable();
  constructor(private http:HttpClient,private route:Router) { }

  register(model:Register){
    return this.http.post(`${environment.appurl}/api/Account/register`,model)
  }
  getJWT(){
    const key=localStorage.getItem(environment.userkey);
    if(key){
      const user:User=JSON.parse(key);
      return user.jwt;
    }
    else{
      return null;
    }
  }
  login(model:Login){
    return this.http.post<User>(`${environment.appurl}/api/Account/login`,model).pipe(
      map((user:User)=>{
        if(user){
          this.setUser(user);
          return user;
        }
        return null;
      })
    );
  }
  private setUser(user:User){
    localStorage.setItem(environment.userkey,JSON.stringify(user));
    this.userSource.next(user);
  }
  refreshUser(jwt:string|null){
    if(jwt==null){
      this.userSource.next(null);
      return of(undefined);
    }
    let headers=new HttpHeaders();
    headers=headers.set('Authorization','Bearer'+jwt);
    return this.http.get<User>(`${environment.appurl}/api/Account/user-token-refresh`,{headers}).pipe(
      map((user:User)=>{
        if(user){
          this.setUser(user);
        }
      })
    )
  }
  logOut(){
    localStorage.removeItem(environment.userkey);
    this.userSource.next(null);
    this.route.navigateByUrl('/');
  }
}
