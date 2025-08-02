import { Component, OnInit } from '@angular/core';
import { PlaySerService } from './play-ser.service';

@Component({
  selector: 'app-play',
  templateUrl: './play.component.html',
  styleUrls: ['./play.component.css']
})
export class PlayComponent implements OnInit{
  message:string | undefined;
  constructor(private playSer:PlaySerService) {

  }
  ngOnInit(): void {
    this.playSer.getPlayer().subscribe({
      next:(response:any)=>this.message=response.value.message,
      error:error=>console.log(error)
    
    })
  }

}
