import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all products', () => {
    const mockProducts = [
      { _id: '1', name: 'Product 1', price: 100, description: 'Desc 1' },
      { _id: '2', name: 'Product 2', price: 200, description: 'Desc 2' }
    ];

    service.getAllProducts().subscribe((response) => {
      expect(response.data.length).toBe(2);
      expect(response.data).toEqual(mockProducts);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/products');
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockProducts });
  });

  it('should create a product', () => {
    const mockProduct = { name: 'Test', price: 50, description: 'Test Desc' };

    service.createProduct(mockProduct).subscribe((response) => {
      expect(response.success).toBe(true);
      expect(response.data.name).toBe('Test');
    });

    const req = httpMock.expectOne('http://localhost:5000/api/products');
    expect(req.request.method).toBe('POST');
    req.flush({ success: true, data: mockProduct });
  });
});
