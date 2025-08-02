import { Component, OnInit } from '@angular/core';
import { ItemServiceService } from './item-service.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{

  products: any[] = [];

  constructor(private itemserv:ItemServiceService){

  }
  ngOnInit(): void {
  this.loadProducts();
  };
  loadProducts(): void {
    this.itemserv.getProducts().subscribe(
      (data) => {
        this.products = data;
        console.log(this.products)
      },
      (error) => {
        console.error('Error loading products:', error);
      }
    );
  }

}
