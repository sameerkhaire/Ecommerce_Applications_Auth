import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AacountService } from '../account/aacount.service';
import { SharedModule } from '../Shared/shared.module';
import { map, Observable } from 'rxjs';
import { User } from '../Shared/Models/User';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class authorizationGuard implements CanActivate {
  constructor(private accountServ:AacountService,private shared:SharedModule,private route:Router) {

  }
  canActivate(route:ActivatedRouteSnapshot,state:RouterStateSnapshot):Observable<boolean>{
    return this.accountServ.user$.pipe(map((user:User|null)=>{
      if(user){
        return true;
      }
      else{
        this.route.navigate(['account/login'],{queryParams:{returnUrl:state.url}});
        return false;
      }
    }))
  }
}

