import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <h1 class="logo">MEAN Stack App</h1>
        <ul class="nav-links">
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/products" routerLinkActive="active">Products</a></li>
          <li><a routerLink="/orders" routerLinkActive="active">Orders</a></li>
          <li><button (click)="logout()" class="btn-logout" *ngIf="isAuthenticated">Logout</button></li>
        </ul>
      </div>
    </nav>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <p>&copy; Design and Developed by Mahendra Kumar. <a href="https://pinsoft.in" target="_blank">pinsoft.in</a></p>
    </footer>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .navbar {
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      color: white;
      padding: 1rem 0;
      box-shadow: 0 8px 32px rgba(102, 126, 234, 0.2);
      position: sticky;
      top: 0;
      z-index: 1000;
      animation: slideDown 0.5s ease-out;
    }
    
    @keyframes slideDown {
      from { transform: translateY(-100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
    }
    
    .logo {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.5px;
      background: linear-gradient(135deg, #fff 0%, #f0f0f0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transition: transform 0.3s ease;
    }
    
    .logo:hover { transform: scale(1.05); }
    
    .nav-links {
      list-style: none;
      display: flex;
      gap: 30px;
      margin: 0;
      padding: 0;
      align-items: center;
    }
    
    .nav-links a {
      color: white;
      text-decoration: none;
      cursor: pointer;
      font-weight: 500;
      position: relative;
      transition: color 0.3s ease;
      padding: 0.5rem 0;
    }
    
    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--accent);
      transition: width 0.3s ease;
    }
    
    .nav-links a:hover::after,
    .nav-links a.active::after {
      width: 100%;
    }
    
    .nav-links a:hover,
    .nav-links a.active {
      color: var(--accent);
    }
    
    .btn-logout {
      background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
    }
    
    .btn-logout:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
    }
    
    .btn-logout:active {
      transform: translateY(0);
    }
    
    .main-content {
      min-height: calc(100vh - 200px);
      padding: 40px 0;
      animation: fadeIn 0.6s ease-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .footer {
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      color: #b0b0b0;
      text-align: center;
      padding: 40px 20px;
      margin-top: 60px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .footer a {
      color: var(--accent);
      text-decoration: none;
      transition: color 0.3s ease;
      font-weight: 600;
    }
    
    .footer a:hover {
      color: #fff;
    }
    
    .footer p {
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
    }
  `]
})
export class AppComponent {
  isAuthenticated = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.isAuthenticated = !!user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
