# MEAN Stack Interview Application

A comprehensive full-stack JavaScript application built with MongoDB, Express, Angular, and Node.js. This project demonstrates a complete CRUD application with user authentication, product management, order processing, and third-party API integration.

## Features

### 1. **MEAN/MERN Stack Application**
- Node.js server with Express framework
- Angular frontend for user interface
- MongoDB integration for product data persistence
- Full CRUD operations for products
- Responsive and clean UI

### 2. **MySQL Integration**
- User authentication system
- User registration and login functionality
- Secure password hashing using bcrypt
- JWT token-based authentication
- User profile management

### 3. **API Development**
- RESTful API design
- Order management system
- Order CRUD operations
- Proper HTTP method usage
- Input validation and error handling
- MongoDB object references

### 4. **API Integration**
- OpenWeather API integration
- Real-time weather data fetching
- Error handling for API failures
- Weather dashboard widget

## Project Structure

```
Mean/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Database connections
│   │   ├── controllers/
│   │   │   ├── productController.js
│   │   │   ├── userController.js
│   │   │   ├── orderController.js
│   │   │   └── weatherController.js
│   │   ├── models/
│   │   │   ├── product.js           # MongoDB schema
│   │   │   └── order.js             # MongoDB schema
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT authentication
│   │   │   └── errorHandler.js
│   │   ├── routes/
│   │   │   ├── productRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── weatherRoutes.js
│   │   ├── scripts/
│   │   │   └── initDatabase.js      # Database initialization
│   │   └── server.js                # Main server entry point
│   ├── tests/
│   │   └── product.test.js          # Unit tests
│   ├── package.json
│   ├── jest.config.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── product-list.component.ts
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── order-management.component.ts
│   │   │   │   └── weather-widget.component.ts
│   │   │   ├── services/
│   │   │   │   ├── product.service.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── order.service.ts
│   │   │   │   └── weather.service.ts
│   │   │   ├── app.component.ts
│   │   │   ├── app.module.ts
│   │   │   ├── app-routing.module.ts
│   │   │   ├── auth.guard.ts
│   │   │   └── auth.interceptor.ts
│   │   ├── main.ts
│   │   ├── index.html
│   │   └── styles.css
│   ├── angular.json
│   ├── tsconfig.json
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Prerequisites

- **Node.js**: v16 or higher
- **npm**: v7 or higher
- **MongoDB**: Local instance or MongoDB Atlas
- **MySQL**: Local instance or cloud-based
- **OpenWeather API Key**: Get from [https://openweathermap.org/api](https://openweathermap.org/api)

## Installation

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and configure
cp .env.example .env
# Edit .env with your database credentials and API keys

# Initialize MySQL database
node src/scripts/initDatabase.js

# Start the server
npm run dev
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the Angular development server
npm start
```

## Configuration

### Backend Environment Variables (.env)

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/mean-app

# MySQL
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=password
MYSQL_DATABASE=mean_app

# JWT
JWT_SECRET=your_jwt_secret_key_change_this
JWT_EXPIRY=7d

# OpenWeather API
OPENWEATHER_API_KEY=your_api_key_here
```

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/users/register
Body: {
  "username": "string",
  "password": "string"
}
Response: {
  "success": true,
  "token": "jwt_token",
  "user": { "userId": number, "username": string }
}
```

#### Login
```
POST /api/users/login
Body: {
  "username": "string",
  "password": "string"
}
Response: {
  "success": true,
  "token": "jwt_token",
  "user": { "userId": number, "username": string }
}
```

### Product Endpoints

#### Get All Products
```
GET /api/products
Response: {
  "success": true,
  "count": number,
  "data": [Product]
}
```

#### Get Product by ID
```
GET /api/products/:id
Response: {
  "success": true,
  "data": Product
}
```

#### Create Product
```
POST /api/products
Headers: Authorization: Bearer {token}
Body: {
  "name": "string",
  "price": number,
  "description": "string"
}
Response: {
  "success": true,
  "data": Product
}
```

#### Update Product
```
PUT /api/products/:id
Headers: Authorization: Bearer {token}
Body: {
  "name": "string",
  "price": number,
  "description": "string"
}
Response: {
  "success": true,
  "data": Product
}
```

#### Delete Product
```
DELETE /api/products/:id
Headers: Authorization: Bearer {token}
Response: {
  "success": true
}
```

### Order Endpoints

#### Create Order
```
POST /api/orders
Headers: Authorization: Bearer {token}
Body: {
  "productIds": ["id1", "id2"],
  "totalAmount": number
}
Response: {
  "success": true,
  "data": Order
}
```

#### Get User Orders
```
GET /api/orders/user/orders
Headers: Authorization: Bearer {token}
Response: {
  "success": true,
  "count": number,
  "data": [Order]
}
```

#### Get Order by ID
```
GET /api/orders/:id
Headers: Authorization: Bearer {token}
Response: {
  "success": true,
  "data": Order
}
```

#### Update Order
```
PUT /api/orders/:id
Headers: Authorization: Bearer {token}
Body: {
  "orderStatus": "pending|confirmed|shipped|delivered|cancelled"
}
Response: {
  "success": true,
  "data": Order
}
```

#### Delete Order
```
DELETE /api/orders/:id
Headers: Authorization: Bearer {token}
Response: {
  "success": true
}
```

### Weather Endpoint

#### Get Weather
```
GET /api/weather/current?city=London
Response: {
  "success": true,
  "data": {
    "city": "string",
    "country": "string",
    "temperature": number,
    "description": "string",
    "humidity": number,
    "windSpeed": number
  }
}
```

## Using the Application

### 1. Start the Services

```bash
# Terminal 1: Start MongoDB (if using local)
mongod

# Terminal 2: Start MySQL (if using local)
mysql -u root -p

# Terminal 3: Start Backend
cd backend
npm run dev

# Terminal 4: Start Frontend
cd frontend
npm start
```

### 2. Access the Application

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:5000/api`

### 3. User Flow

1. **Register/Login**: Create account or login with existing credentials
2. **Dashboard**: View overview and weather information
3. **Products**: Browse, create, edit, and delete products
4. **Orders**: Create and manage orders
5. **Weather**: Check weather for any city

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

### Sample Test Cases

```javascript
// Product Controller Tests
- POST /api/products - Create new product
- GET /api/products - Fetch all products
- PUT /api/products/:id - Update product
- DELETE /api/products/:id - Delete product

// User Controller Tests
- POST /api/users/register - User registration
- POST /api/users/login - User login
- GET /api/users/profile - Get user profile (protected)

// Order Controller Tests
- POST /api/orders - Create order
- GET /api/orders/user/orders - Get user orders
- PUT /api/orders/:id - Update order status
- DELETE /api/orders/:id - Cancel order
```

## Security Features

1. **Password Security**: Bcrypt hashing with salt rounds
2. **JWT Authentication**: Token-based authentication
3. **Authorization Guards**: Route protection in Angular
4. **Input Validation**: Express validator for all inputs
5. **CORS**: Cross-origin resource sharing configured
6. **Error Handling**: Comprehensive error handling middleware

## Database Schema

### MongoDB - Products Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "price": Number,
  "description": String,
  "stock": Number,
  "createdAt": Date,
  "updatedAt": Date
}
```

### MongoDB - Orders Collection
```json
{
  "_id": ObjectId,
  "orderId": String,
  "userId": Number,
  "productIds": [ObjectId],
  "totalAmount": Number,
  "orderStatus": String,
  "createdAt": Date,
  "updatedAt": Date
}
```

### MySQL - Users Table
```sql
id INT AUTO_INCREMENT PRIMARY KEY
username VARCHAR(255) NOT NULL UNIQUE
password VARCHAR(255) NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

## Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: 400 Bad Request
- **Authentication Errors**: 401 Unauthorized
- **Authorization Errors**: 403 Forbidden
- **Not Found Errors**: 404 Not Found
- **Server Errors**: 500 Internal Server Error

## Deployment

### Backend Deployment

1. Set environment variables in your hosting platform
2. Ensure MongoDB and MySQL are accessible
3. Deploy to platforms like:
   - Heroku
   - AWS EC2
   - DigitalOcean
   - Azure App Service

### Frontend Deployment

```bash
# Build for production
cd frontend
ng build --configuration production

# Deploy dist folder to:
- Netlify
- Vercel
- AWS S3 + CloudFront
- GitHub Pages
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB service is running
- Check connection string in .env
- Verify firewall settings

### MySQL Connection Issues
- Verify MySQL service is running
- Check credentials in .env
- Run database initialization script

### Angular Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Angular cache: `ng cache clean`

### API CORS Issues
- Verify CORS is enabled in backend
- Check frontend API URL configuration

## Future Enhancements

1. Add payment gateway integration
2. Implement email notifications
3. Add product search and filtering
4. Create admin dashboard
5. Implement product reviews and ratings
6. Add inventory management
7. Create order tracking system
8. Implement real-time notifications with WebSocket

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License.

## Author

Created for Angular Interview Test

## Support

For support, email recruitment@atdrive.com with subject line: "YourName _ Coding Test"

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [OpenWeather API](https://openweathermap.org/api)

---

**Last Updated**: March 2024
**Version**: 1.0.0
