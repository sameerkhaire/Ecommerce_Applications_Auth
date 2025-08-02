import { Component } from '@angular/core';
import { AacountService } from '../account/aacount.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

constructor(public accountSer:AacountService) {

}
logout(){
  this.accountSer.logOut();
}
}
