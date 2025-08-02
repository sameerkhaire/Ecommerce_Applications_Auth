import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AacountService } from '../aacount.service';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { User } from 'src/app/Shared/Models/User';
import { NotExpr } from '@angular/compiler';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{
  loginForm:FormGroup;
  submitted=false;
  errorMessages:string[]=[];
  returnUrl:string|null=null;
   constructor(private accountSer:AacountService,private route:Router,private activeRoute:ActivatedRoute) {
     this.loginForm=new FormGroup({
      userName:new FormControl('',[Validators.required,Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]),
       password:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(12)])
      })
      this.accountSer.user$.pipe(take(1)).subscribe({
        next:(user:User|null)=>{
          if(user){
            this.route.navigateByUrl('/');
          }else{
            this.activeRoute.queryParamMap.subscribe({
              next:(params:any)=>{
                if(params){
                  this.returnUrl=params.get('returnurl');
                }
              }
            })
          }
        }
      })
   }
   ngOnInit(): void {
 
   }
 
    login(){
     this.submitted=true;
     this.errorMessages=[];
     if(this.loginForm.valid){
     this.accountSer.login(this.loginForm.value).subscribe({
       next:(response)=>{ 
        if(this.returnUrl)
        {
          this.route.navigateByUrl(this.returnUrl)
        }
        else{
          this.route.navigateByUrl('/');
        }
        
        },
       error:error=>{
        if(error.error.error){
          this.errorMessages=error.error.error;
        }
        else{
          this.errorMessages.push(error.error);
        }
       }
     })
   }
   }

}
