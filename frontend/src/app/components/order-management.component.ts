import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from '../services/order.service';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-order-management',
  template: `
    <div class="container">
      <h2>Order Management</h2>
      
      <button (click)="showForm = !showForm" class="btn btn-primary">
        {{ showForm ? 'Hide' : 'Create' }} Order
      </button>

      <div *ngIf="showForm" class="form-container">
        <h3>Create New Order</h3>
        <form (ngSubmit)="createOrder()">
          <div class="form-group">
            <label>Select Products:</label>
            <div class="product-list">
              <label *ngFor="let product of products">
                <input 
                  type="checkbox" 
                  [value]="product._id"
                  (change)="onProductSelect($event)"
                />
                {{ product.name }} - {{ product.price }}
              </label>
            </div>
          </div>

          <input 
            [(ngModel)]="newOrder.totalAmount" 
            name="totalAmount" 
            type="number" 
            placeholder="Total Amount" 
            required
          />

          <button type="submit" class="btn btn-success">Create Order</button>
          <button type="button" (click)="cancelOrder()" class="btn btn-secondary">Cancel</button>
        </form>
      </div>

      <div *ngIf="orders.length > 0" class="orders-list">
        <h3>Your Orders</h3>
        <div *ngFor="let order of orders" class="order-card">
          <h4>{{ order.orderId }}</h4>
          <p><strong>Total:</strong> {{ order.totalAmount }}</p>
          <p><strong>Status:</strong> {{ order.orderStatus }}</p>
          <p><strong>Created:</strong> {{ order.createdAt | date }}</p>
          <div class="actions">
            <button (click)="updateStatus(order)" class="btn btn-warning">Update Status</button>
            <button (click)="deleteOrder(order._id)" class="btn btn-danger">Delete</button>
          </div>
        </div>
      </div>

      <p *ngIf="orders.length === 0">No orders found</p>
    </div>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 20px;
      animation: fadeIn 0.6s ease-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .container h2 {
      font-size: 32px;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 3px solid var(--primary);
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }
    
    .btn {
      padding: 12px 20px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
      margin-bottom: 20px;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
      color: white;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }
    
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
    }
    
    .btn-success { background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; }
    .btn-success:hover { transform: translateY(-2px); }
    
    .btn-warning { background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%); color: white; }
    .btn-warning:hover { transform: translateY(-2px); }
    
    .btn-danger { background: linear-gradient(135deg, #dc3545 0%, #ff6b6b 100%); color: white; }
    .btn-danger:hover { transform: translateY(-2px); }
    
    .btn-secondary { background: linear-gradient(135deg, #6c757d 0%, #495057 100%); color: white; }
    .btn-secondary:hover { transform: translateY(-2px); }
    
    .form-container {
      background: white;
      padding: 30px;
      margin: 30px 0;
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
      animation: slideDown 0.5s ease-out;
    }
    
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .form-container h3 {
      margin: 0 0 25px 0;
      font-size: 20px;
      font-weight: 700;
      color: #333;
    }
    
    .form-group { margin: 20px 0; }
    
    .form-group label {
      display: block;
      font-weight: 600;
      margin-bottom: 10px;
      color: #333;
    }
    
    form { display: flex; flex-direction: column; gap: 16px; }
    
    input {
      padding: 14px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }
    
    input:focus {
      outline: none;
      border-color: var(--primary);
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .product-list {
      border: 2px solid #e0e0e0;
      padding: 15px;
      border-radius: 8px;
      max-height: 250px;
      overflow-y: auto;
      background: #f8f9fa;
    }
    
    .product-list label {
      display: block;
      padding: 10px;
      margin: 5px 0;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      border-left: 3px solid transparent;
    }
    
    .product-list label:hover {
      background: #f0f0f0;
      border-left-color: var(--primary);
    }
    
    .product-list input[type="checkbox"] {
      margin-right: 10px;
      cursor: pointer;
    }
    
    .orders-list {
      margin-top: 30px;
    }
    
    .orders-list h3 {
      font-size: 22px;
      margin-bottom: 20px;
      color: #333;
      font-weight: 700;
    }
    
    .order-card {
      border: 2px solid #e0e0e0;
      padding: 20px;
      margin: 15px 0;
      border-radius: 10px;
      background: white;
      transition: all 0.3s ease;
      animation: slideUp 0.5s ease-out;
    }
    
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .order-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);
      border-color: var(--primary);
    }
    
    .order-card h4 {
      margin: 0 0 15px 0;
      color: var(--primary);
      font-size: 18px;
    }
    
    .order-card p {
      margin: 8px 0;
      color: #666;
    }
    
    .actions {
      display: flex;
      gap: 10px;
      margin-top: 15px;
    }
    
    .actions .btn {
      flex: 1;
      margin-bottom: 0;
      padding: 10px 15px;
    }
  `]
})
export class OrderManagementComponent implements OnInit {
  orders: Order[] = [];
  products: Product[] = [];
  newOrder: Order = { userId: 0, productIds: [], totalAmount: 0 };
  showForm = false;
  selectedProducts: string[] = [];

  constructor(
    private orderService: OrderService,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.loadOrders();
    this.loadProducts();
  }

  loadOrders(): void {
    this.orderService.getUserOrders().subscribe({
      next: (response: any) => {
        this.orders = response.data;
      },
      error: (error) => console.error('Error loading orders:', error)
    });
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (response: any) => {
        this.products = response.data;
      },
      error: (error) => console.error('Error loading products:', error)
    });
  }

  onProductSelect(event: any): void {
    if (event.target.checked) {
      this.selectedProducts.push(event.target.value);
    } else {
      this.selectedProducts = this.selectedProducts.filter(id => id !== event.target.value);
    }
  }

  createOrder(): void {
    if (this.selectedProducts.length === 0 || this.newOrder.totalAmount <= 0) {
      alert('Please select products and enter total amount');
      return;
    }

    this.newOrder.productIds = this.selectedProducts;
    this.orderService.createOrder(this.newOrder).subscribe({
      next: () => {
        this.loadOrders();
        this.resetForm();
      },
      error: (error) => console.error('Error creating order:', error)
    });
  }

  updateStatus(order: Order): void {
    const newStatus = prompt('Enter new status (pending/confirmed/shipped/delivered/cancelled):', order.orderStatus);
    if (newStatus) {
      this.orderService.updateOrder(order._id!, { orderStatus: newStatus }).subscribe({
        next: () => this.loadOrders(),
        error: (error) => console.error('Error updating order:', error)
      });
    }
  }

  deleteOrder(id: string | undefined): void {
    if (!id) return;
    if (confirm('Are you sure?')) {
      this.orderService.deleteOrder(id).subscribe({
        next: () => this.loadOrders(),
        error: (error) => console.error('Error deleting order:', error)
      });
    }
  }

  cancelOrder(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.newOrder = { userId: 0, productIds: [], totalAmount: 0 };
    this.selectedProducts = [];
    this.showForm = false;
  }
}
