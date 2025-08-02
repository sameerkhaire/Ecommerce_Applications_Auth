import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './Shared/Component/errors/not-found/not-found.component';
import { PlayComponent } from './play/play.component';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  {path:'',component:HomeComponent},
  { path: 'account', loadChildren: () => import('./account/account.module').then(m => m.AccountModule) },
  {
   path:'',
   runGuardsAndResolvers:'always',
   canActivate:[authGuard],
   children:[
    {path:'play',component:PlayComponent}
   ]
  },
  {path:'not-found',component:NotFoundComponent},
  {path:'**',component:NotFoundComponent,pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
