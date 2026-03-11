import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { OrderService } from '../services/order.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <h1>Welcome, {{ currentUser?.username }}!</h1>
      
      <div class="dashboard-grid">
        <div class="dashboard-section">
          <h2>Quick Stats</h2>
          <div class="stats">
            <div class="stat-card">
              <h3>Total Orders</h3>
              <p class="stat-value">{{ totalOrders }}</p>
            </div>
            <div class="stat-card">
              <h3>Total Products</h3>
              <p class="stat-value">{{ totalProducts }}</p>
            </div>
          </div>
        </div>

        <div class="dashboard-section">
          <app-weather-widget></app-weather-widget>
        </div>
      </div>

      <div class="dashboard-section">
        <h2>Quick Links</h2>
        <div class="quick-links">
          <a routerLink="/products" class="link-card">
            <h3>Manage Products</h3>
            <p>Add, edit, or delete products</p>
          </a>
          <a routerLink="/orders" class="link-card">
            <h3>View Orders</h3>
            <p>Manage your orders</p>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      animation: fadeIn 0.6s ease-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .dashboard-container h1 {
      font-size: 32px;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid var(--primary);
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }
    
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
      margin: 30px 0;
    }
    
    @media (max-width: 768px) {
      .dashboard-grid { grid-template-columns: 1fr; }
    }
    
    .dashboard-section {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      animation: slideUp 0.6s ease-out;
    }
    
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .dashboard-section:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 35px rgba(102, 126, 234, 0.15);
    }
    
    .dashboard-section h2 {
      font-size: 20px;
      margin: 0 0 25px 0;
      color: #333;
      font-weight: 700;
      letter-spacing: -0.3px;
    }
    
    .stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    .stat-card {
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      padding: 25px;
      border-radius: 10px;
      text-align: center;
      border: 2px solid rgba(102, 126, 234, 0.1);
      transition: all 0.3s ease;
    }
    
    .stat-card:hover {
      transform: translateY(-3px);
      border-color: var(--primary);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.15);
    }
    
    .stat-card h3 {
      font-size: 13px;
      font-weight: 600;
      color: #666;
      margin: 0 0 10px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .stat-value {
      font-size: 38px;
      font-weight: 800;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .quick-links {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    .link-card {
      display: block;
      padding: 30px;
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      color: white;
      border-radius: 10px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.25);
      position: relative;
      overflow: hidden;
    }
    
    .link-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: left 0.5s ease;
    }
    
    .link-card:hover::before {
      left: 100%;
    }
    
    .link-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.35);
    }
    
    .link-card h3 {
      margin: 0 0 12px 0;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.3px;
      position: relative;
      z-index: 1;
    }
    
    .link-card p {
      margin: 0;
      font-size: 14px;
      opacity: 0.95;
      position: relative;
      z-index: 1;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  totalOrders = 0;
  totalProducts = 0;

  constructor(
    private authService: AuthService,
    private orderService: OrderService,
    private productService: ProductService
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    // Load total products
    this.productService.getAllProducts().subscribe({
      next: (response: any) => {
        this.totalProducts = response.data?.length || 0;
      },
      error: (error) => console.error('Error loading products:', error)
    });

    // Load total orders for current user
    this.orderService.getUserOrders().subscribe({
      next: (response: any) => {
        this.totalOrders = response.data?.length || 0;
      },
      error: (error) => console.error('Error loading orders:', error)
    });
  }
}
