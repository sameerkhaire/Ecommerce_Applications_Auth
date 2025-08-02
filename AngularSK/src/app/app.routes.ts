import { Routes } from '@angular/router';
import { ListItemComponent } from './item/List-Item/list-item/list-item.component';
import { ItemComponent } from './item/item.component';

export const routes: Routes = [{path:'list',component:ListItemComponent},{path:'item',component:ItemComponent}];
