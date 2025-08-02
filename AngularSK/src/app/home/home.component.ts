import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AppSerService } from '../app-ser.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HttpClientModule,NgFor],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  product:any[]=[];
  constructor(private appser:AppSerService) {
    
  }
  ngOnInit(): void {
   this.appser.GetAllProducts().subscribe(
    (data:any)=>{
      this.product=data;
      console.log(data);
    }
   )
  }

}
