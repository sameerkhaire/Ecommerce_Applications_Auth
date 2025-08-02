import { CommonModule, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { AppSerService } from '../app-ser.service';
@Component({
  selector: 'app-item',
  standalone: true,
  imports: [HttpClientModule, ReactiveFormsModule, CommonModule],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent {
  imageFile: File | null = null;
  prodsForm!:FormGroup;
  constructor(private appser:AppSerService){
  this.prodsForm=new FormGroup({
    name:new FormControl('',Validators.required),
    description:new FormControl('',[Validators.minLength(2)]),
    pictureUrl:new FormControl('',[Validators.required]),
    price:new FormControl('',Validators.required),
    type:new FormControl('',Validators.required),
    brand:new FormControl('',Validators.required),
    quantityInStock:new FormControl('',Validators.required)
  })
  }
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.imageFile = input.files[0];
      this.prodsForm.get('pictureUrl')?.setValue(this.imageFile.name); 
    }
  }
  convertImageToBase64(file: File | null): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject('No file selected');
        return; 
      }
  
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = () => {
        reject('Error reading file');
      };
  
      reader.readAsDataURL(file);
    });
  }
  onSubmit() {
    if (this.prodsForm.valid) {
      const formValues = this.prodsForm.value;
      this.convertImageToBase64(this.imageFile).then((base64Image: string) => {
        formValues.pictureUrl=base64Image;
      });
      this.appser.AddProducts(formValues).subscribe(
        (data:any)=>{
          console.log(data);
        }
      )
    }
    else{
      console.log("invalid form");
    }
  }

  OnDataRecieved(data:any){
      console.log(data);
  }
}
