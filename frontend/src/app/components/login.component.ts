import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="auth-container">
      <div class="auth-form">
        <h2>{{ isLoginMode ? 'Login' : 'Register' }}</h2>
        
        <form (ngSubmit)="submit()">
          <input 
            [(ngModel)]="username" 
            name="username"
            type="text"
            placeholder="Username" 
            required
          />
          <input 
            [(ngModel)]="password" 
            name="password"
            type="password"
            placeholder="Password" 
            required
          />
          <button type="submit" class="btn btn-primary">
            {{ isLoginMode ? 'Login' : 'Register' }}
          </button>
        </form>

        <p class="toggle-mode">
          {{ isLoginMode ? 'Don\'t have an account?' : 'Already have an account?' }}
          <a (click)="isLoginMode = !isLoginMode; clearForm()">
            {{ isLoginMode ? 'Register' : 'Login' }}
          </a>
        </p>

        <div *ngIf="error" class="error-message">
          {{ error }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      animation: fadeIn 0.6s ease-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .auth-form {
      background: white;
      padding: 45px;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(102, 126, 234, 0.2);
      width: 100%;
      max-width: 420px;
      animation: slideUp 0.6s ease-out;
    }
    
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    h2 {
      text-align: center;
      margin: 0 0 30px 0;
      font-size: 28px;
      font-weight: 700;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    form {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    
    input {
      padding: 14px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 15px;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }
    
    input:focus {
      outline: none;
      border-color: var(--primary);
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    input::placeholder {
      color: #999;
    }
    
    .btn {
      padding: 14px 20px;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
      margin-top: 8px;
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
    }
    
    .btn:active {
      transform: translateY(0);
    }
    
    .toggle-mode {
      text-align: center;
      margin-top: 25px;
      font-size: 14px;
      color: #666;
    }
    
    .toggle-mode a {
      color: var(--primary);
      cursor: pointer;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .toggle-mode a:hover {
      color: var(--secondary);
      text-decoration: underline;
    }
    
    .error-message {
      color: #c42e3b;
      padding: 14px 16px;
      background: linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%);
      border-radius: 8px;
      border-left: 4px solid #dc3545;
      animation: slideIn 0.3s ease-out;
      font-weight: 500;
    }
    
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  isLoginMode = true;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  submit(): void {
    if (!this.username || !this.password) {
      this.error = 'Username and password are required';
      return;
    }

    const request = this.isLoginMode
      ? this.authService.login(this.username, this.password)
      : this.authService.register(this.username, this.password);

    request.subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.error = error.error?.message || 'An error occurred';
      }
    });
  }

  clearForm(): void {
    this.username = '';
    this.password = '';
    this.error = '';
  }
}
