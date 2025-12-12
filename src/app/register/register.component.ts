import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, HeaderComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  Register: FormGroup

  constructor(private fb: FormBuilder , private api:ApiService) {
    this.Register = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-z ]*')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('[a-zA-z0-9]*')]]
    })
  }

  userRegister(){
    if(this.Register.valid){
      const name=this.Register.value.name
      const email=this.Register.value.email
      const password=this.Register.value.password

      this.api.registerAPI({name,email,password}).subscribe((res:any)=>{
        console.log(res);
        this.Register.reset()
        
      })


    }
  }

}
