import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { DetailsService } from '../details.service';
import { LoginModel } from '../model/model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(private details: DetailsService) {}

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),
     password: new FormControl('', [
  Validators.required,
  Validators.minLength(4)
])

    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      alert('Form is invalid!');
      return;
    }

    const user: LoginModel = this.loginForm.value;

    this.details.login(user).subscribe(users => {
      if (users && users.length > 0) {
        alert('Login success!');
      } else {
        alert('Invalid credentials!');
      }
    });
  }
}
