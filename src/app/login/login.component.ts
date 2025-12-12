import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule , ReactiveFormsModule , HeaderComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  Login:FormGroup


  constructor(private api:ApiService , private fb:FormBuilder , private router:Router){
    this.Login=this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.pattern('[a-zA-z0-9]*')]]
    })
    
   }


   userLogin(){
    if(this.Login.valid){
      const email=this.Login.value.email
      const password=this.Login.value.password

      this.api.loginAPI({email,password}).subscribe((res:any)=>{
        this.router.navigateByUrl('/all-products')
        sessionStorage.setItem('user',JSON.stringify(res))
        
      })
    }
    else{
      alert("Please Fill The Form Correctly")
    }
   }

}
