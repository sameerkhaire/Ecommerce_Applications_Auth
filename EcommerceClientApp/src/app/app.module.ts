import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from './Shared/shared.module';
import { PlayComponent } from './play/play.component';
import{HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import { myjwtInterceptor } from './Interceptor/myjwt.interceptor';
import { ItemServiceService } from './home/item-service.service';
import { PlaySerService } from './play/play-ser.service';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    PlayComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    BrowserAnimationsModule,
    HttpClientModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useFactory: myjwtInterceptor,  
      multi: true
    },
    ItemServiceService,
    PlaySerService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
