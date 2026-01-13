import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private router : Router){}
email : string = "";
password : string = "";
showerror : boolean = false;

login(mail: string, pass : string) {

  if (mail === "sohan@gmail.com" && pass === "gogogogogo"){
    console.log("sucess");
    this.showerror = false;
    this.router.navigate(['/neon/home']);
  }
  else {
    this.showerror = true;
  }
}
}
