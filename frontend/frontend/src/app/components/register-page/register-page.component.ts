import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-register-page',
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './register-page.component.html'
})
export class RegisterPageComponent {
  form: any = {
    username: null,
    password: null,
    firstName: null,
    lastName: null
  }

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onSubmit(): void {
    this.http.post("https://localhost:7081/api/Login/register", this.form, 
      { responseType: 'text' }
    ).subscribe({
      next: (data: any) => {
        alert('Registration successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration error:', err);
        alert('Registration failed!');
      }
    });
  }
}