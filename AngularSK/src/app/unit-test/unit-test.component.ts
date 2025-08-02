import { Component } from '@angular/core';

@Component({
  selector: 'app-unit-test',
  standalone: true,
  imports: [],
  templateUrl: './unit-test.component.html',
  styleUrl: './unit-test.component.css'
})
export class UnitTestComponent {
num1!:number;
num2!:number;
result!:number;
addition(){
  this.result=this.num1+this.num2;
  return this.result;
}
}
