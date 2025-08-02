import { Component, OnInit } from '@angular/core';
import { AacountService } from './account/aacount.service';
import { ItemServiceService } from './home/item-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  implements OnInit{
  title = 'EcommerceClientApp';
products:any[]=[];
  constructor(private accountSer:AacountService,private itemser:ItemServiceService) {

    
  }
  ngOnInit(): void {
    // this.itemser.getProducts().subscribe(
    //   (data: any) => {
    //     console.log('Product data:', data);
    //     this.products = data; 
    //   },
    //   (error) => {
    //     console.error('There was an error!', error);
    //   }
    // );  
  }
  private refreshUser(){
    const jwt=this.accountSer.getJWT();
    if(jwt){
      this.accountSer.refreshUser(jwt).subscribe({
        next:_=>{},
        error:_=>{
          this.accountSer.logOut();
        }
      })
    }
    else
    {
      this.accountSer.refreshUser(null).subscribe();
    }
  }

}
