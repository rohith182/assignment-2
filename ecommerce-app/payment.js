//iv. payment.js - Payment processing import { reduceStock } from './product.js'; import { getCartItems, getCartTotal, clearCart } from './cart.js'; import { applyDiscount } from './discount.js'; // TODO: Implement these functions export function processPayment(paymentMethod, couponCode = null) { // 1. Get cart items and total // 2. Apply discount if coupon provided // 3. Validate payment method (card/upi/cod) // 4. Process payment (simulate) // 5. Reduce stock for all items // 6. Clear cart // 7. Generate order summary // Return order summary: // { // orderId: ..., // items: [...], // subtotal: ..., // discount: ..., // total: ..., // paymentMethod: ..., // status: 'success/failed', // message: '...' // } } export function validatePaymentMethod(method) { // Check if method is valid (card/upi/cod) } function generateOrderId() { // Generate random order ID return 'ORD' + Date.now(); }

// payment.js
import { reduceStock } from './product.js';
import { getCartItems, getCartTotal, clearCart } from './cart.js';
import { applyDiscount } from './discount.js';

function generateOrderId() {
  return 'ORD' + Date.now();
}

export function validatePaymentMethod(method) {
  const valid = ['card', 'upi', 'cod'];
  return valid.includes(method);
}

export function processPayment(paymentMethod, couponCode = null) {
  const cartItems = getCartItems();
  if (cartItems.length === 0) return { status: 'failed', message: 'Cart is empty' };

  const subtotal = getCartTotal();
  const discountData = couponCode ? applyDiscount(subtotal, couponCode, cartItems) : { discount: 0, finalTotal: subtotal, message: 'No coupon applied', originalTotal: subtotal };

  if (!validatePaymentMethod(paymentMethod)) return { status: 'failed', message: 'Invalid payment method' };

  // Reduce stock
  cartItems.forEach(item => reduceStock(item.productId, item.quantity));

  // Clear cart
  clearCart();

  return {
    orderId: generateOrderId(),
    items: cartItems,
    subtotal,
    discount: discountData.discount,
    total: discountData.finalTotal,
    paymentMethod,
    status: 'success',
    message: discountData.message
  };
}
