import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { DetailsService } from '../details.service';
import { RegisterModel } from '../model/model';
import { Router } from '@angular/router'
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;

  constructor(private details: DetailsService,private router: Router) {}

  ngOnInit(): void {
    this.registerForm = new FormGroup({
      name: new FormControl('', Validators.required),
      mobilenumber: new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
      email: new FormControl('', [
  Validators.required,
  Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$')]),

      password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
       this.registerForm.markAllAsTouched();
      alert('Form is invalid!');
      return;
    }

    const user: RegisterModel = this.registerForm.value;
    this.details.addUser(user).subscribe(() => {
      alert('User registered successfully!');
      this.registerForm.reset();
      this.router.navigate(['/login'])
    });
  }
}
