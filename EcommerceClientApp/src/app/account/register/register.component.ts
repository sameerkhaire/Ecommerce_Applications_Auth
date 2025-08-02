import { Component, inject, OnInit } from '@angular/core';
import { AacountService } from '../aacount.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { User } from 'src/app/Shared/Models/User';
import { take } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit{
 registerForm:FormGroup;
 submitted=false;
 errorMessages:string[]=[];
  constructor(private accountSer:AacountService,private route:Router) {
    this.registerForm=new FormGroup({
      firstName:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(15)]),
      lastName:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(15)]),
      email:new FormControl('',[Validators.required,Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]),
      password:new FormControl('',[Validators.required,Validators.minLength(6),Validators.maxLength(12)])
     })
     this.accountSer.user$.pipe(take(1)).subscribe({
      next:(user:User|null)=>{
        if(user){
          this.route.navigateByUrl('/');
        }
      }
     })
  }
  ngOnInit(): void {

  }

   register(){
    this.submitted=true;
    this.errorMessages=[];
    if(this.registerForm.valid){
    this.accountSer.register(this.registerForm.value).subscribe({
      next:(response)=>{ console.log(response)},
      error:error=>{console.log(error)}
    })
  }
  }

}
