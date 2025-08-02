import { Component } from '@angular/core';
import { HomeComponent } from "./home/home.component";
import { ItemComponent } from "./item/item.component";
import { ListItemComponent } from "./item/List-Item/list-item/list-item.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListItemComponent,RouterModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularSK';
}
