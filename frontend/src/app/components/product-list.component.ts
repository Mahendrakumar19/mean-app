import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-product-list',
  template: `
    <div class="container">
      <h2>Products</h2>
      
      <button (click)="showForm = !showForm" class="btn btn-primary">
        {{ showForm ? 'Hide' : 'Add' }} Product
      </button>

      <div *ngIf="showForm" class="form-container">
        <h3>{{ editingProduct ? 'Edit' : 'Add New' }} Product</h3>
        <form (ngSubmit)="saveProduct()">
          <input 
            [(ngModel)]="newProduct.name" 
            name="name" 
            placeholder="Product Name" 
            required
          />
          <input 
            [(ngModel)]="newProduct.price" 
            name="price" 
            type="number" 
            placeholder="Price" 
            required
          />
          <textarea 
            [(ngModel)]="newProduct.description" 
            name="description" 
            placeholder="Description"
            required
          ></textarea>
          <button type="submit" class="btn btn-success">
            {{ editingProduct ? 'Update' : 'Add' }}
          </button>
          <button type="button" (click)="cancelEdit()" class="btn btn-secondary">Cancel</button>
        </form>
      </div>

      <div *ngIf="!showForm && products.length > 0" class="products-grid">
        <div *ngFor="let product of products" class="product-card">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ product.price }}</p>
          <p>{{ product.description }}</p>
          <div class="actions">
            <button (click)="editProduct(product)" class="btn btn-warning">Edit</button>
            <button (click)="deleteProduct(product._id!)" class="btn btn-danger">Delete</button>
          </div>
        </div>
      </div>

      <p *ngIf="products.length === 0">No products available</p>
    </div>
  `,
  styles: [`
    :host { --primary: #667eea; --secondary: #764ba2; --accent: #f093fb; }
    
    .container {
      max-width: 1200px;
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
      padding: 12px 24px;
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
    
    .btn-success {
      background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
      color: white;
      box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
    }
    
    .btn-success:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(40, 167, 69, 0.4);
    }
    
    .btn-warning {
      background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
      color: white;
      box-shadow: 0 4px 15px rgba(255, 193, 7, 0.3);
    }
    
    .btn-warning:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(255, 193, 7, 0.4);
    }
    
    .btn-danger {
      background: linear-gradient(135deg, #dc3545 0%, #ff6b6b 100%);
      color: white;
      box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
    }
    
    .btn-danger:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(220, 53, 69, 0.4);
    }
    
    .btn-secondary {
      background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
      color: white;
      box-shadow: 0 4px 15px rgba(108, 117, 125, 0.3);
    }
    
    .btn-secondary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(108, 117, 125, 0.4);
    }
    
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
    
    form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    input, textarea {
      padding: 14px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      font-family: inherit;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }
    
    input:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    textarea {
      resize: vertical;
      min-height: 100px;
    }
    
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 25px;
      margin: 20px 0;
    }
    
    .product-card {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      border: 2px solid transparent;
      animation: slideUp 0.5s ease-out;
    }
    
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .product-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
      border-color: var(--primary);
    }
    
    .product-card h3 {
      margin: 0 0 15px 0;
      font-size: 18px;
      font-weight: 700;
      color: #333;
    }
    
    .price {
      font-size: 24px;
      font-weight: 800;
      background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 10px 0;
    }
    
    .product-card p {
      color: #666;
      line-height: 1.5;
      margin: 10px 0;
      font-size: 14px;
    }
    
    .actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }
    
    .actions .btn {
      flex: 1;
      margin-bottom: 0;
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  newProduct: Product = { name: '', price: 0, description: '' };
  showForm = false;
  editingProduct: Product | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (response: any) => {
        this.products = response.data;
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  saveProduct(): void {
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct._id!, this.newProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.resetForm();
        },
        error: (error) => console.error('Error updating product:', error)
      });
    } else {
      this.productService.createProduct(this.newProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.resetForm();
        },
        error: (error) => console.error('Error creating product:', error)
      });
    }
  }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.newProduct = { ...product };
    this.showForm = true;
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: (error) => console.error('Error deleting product:', error)
      });
    }
  }

  private resetForm(): void {
    this.newProduct = { name: '', price: 0, description: '' };
    this.editingProduct = null;
    this.showForm = false;
  }
}
