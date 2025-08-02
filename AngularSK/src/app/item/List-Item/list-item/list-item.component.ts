import { Component, EventEmitter, OnInit, Output, output } from '@angular/core';
import { AppSerService } from '../../../app-ser.service';
import { NgFor } from '@angular/common';
import { Product } from '../../../Classes/Product';
import { ItemComponent } from '../../item.component';

@Component({
  selector: 'app-list-item',
  standalone: true,
  imports: [NgFor],
  templateUrl: './list-item.component.html',
  styleUrl: './list-item.component.css'
})
export class ListItemComponent implements OnInit{

    product:any[]=[];
    productt!:Product;
    @Output() sendDataToParent:EventEmitter<string>=new EventEmitter();
    constructor(private appser:AppSerService) {
      
    }
    ngOnInit(): void {
      this.GetAllPrds();
    }
    GetAllPrds(){
      this.appser.GetAllProducts().subscribe(
        (data:any)=>{
          this.product=data;
          console.log(data);
        }
       )
    }
    DeletePrds(id:number){
      this.appser.DeleteProduct(id).subscribe(
        (data:any)=>{
          console.log(data);
          this.GetAllPrds();
        }
      )
    }
    GetPrdsById(id:number){
       this.appser.GetIDByProduct(id).subscribe(
        (data:any)=>{
          this.productt=data;
          console.log(this.productt);
          this.sendDataToParent.emit(data);
        }
       )
    }

}
