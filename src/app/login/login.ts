import { Component } from '@angular/core';
import { Api } from '../services/api';
import { LoginUser } from '../models/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private api : Api){}


loginUser : LoginUser = {
  email : "iraklibibilashvili99@gmail.com",
  password : "Ema@ema123"
}

  login(form : any){
 

      console.log(form);
      console.log(form.value);
      console.log(form.valid);
      

      this.api.post("auth/login", form.value)
      .subscribe((resp : any) =>{ 
     

         localStorage.setItem("token", resp.data.accessToken)
         localStorage.setItem("refreshToken", resp.data.refreshToken)
      })
  }


  
}






