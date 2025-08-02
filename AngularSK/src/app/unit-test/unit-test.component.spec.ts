// import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentFixture, TestBed } from "@angular/core/testing";
import { UnitTestComponent } from "./unit-test.component";

// import { UnitTestComponent } from './unit-test.component';

// describe('UnitTestComponent', () => {
//   let component: UnitTestComponent;
//   let fixture: ComponentFixture<UnitTestComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [UnitTestComponent]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(UnitTestComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

//Test Suite
describe('UnitTest Component',()=>{

  //Test spec
  it('Test addition method. Pass num1>0,num2>0 return result>0',async ()=>{
    await TestBed.configureTestingModule({
            imports: [UnitTestComponent]
          })
          .compileComponents();
          let component: UnitTestComponent;
          let fixture: ComponentFixture<UnitTestComponent>;
          fixture = TestBed.createComponent(UnitTestComponent);
          component = fixture.componentInstance;
          component.num1=10;
          component.num2=60;

          component.addition();

          expect(component.result).toEqual(30);
  })
})