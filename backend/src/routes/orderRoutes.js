const express = require('express');
const { body, param } = require('express-validator');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const validateOrder = [
  body('productIds')
    .isArray({ min: 1 })
    .withMessage('At least one product ID is required'),
  body('totalAmount')
    .isFloat({ min: 0 })
    .withMessage('Total amount must be a positive number')
];

const validateOrderUpdate = [
  body('orderStatus')
    .optional()
    .isIn(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status')
];

const validateObjectId = [
  param('id').matches(/^[0-9a-fA-F]{24}$/).withMessage('Invalid order ID')
];

// Routes
router.post('/', authMiddleware, validateOrder, orderController.createOrder);
router.get('/user/orders', authMiddleware, orderController.getUserOrders);
router.get('/:id', authMiddleware, validateObjectId, orderController.getOrderById);
router.put('/:id', authMiddleware, validateObjectId, validateOrderUpdate, orderController.updateOrder);
router.delete('/:id', authMiddleware, validateObjectId, orderController.deleteOrder);

module.exports = router;
