//ii. cart.js - Shopping cart operations import { getProductById, checkStock } from './product.js'; let cartItems = []; // TODO: Implement these functions export function addToCart(productId, quantity) { // 1. Get product details // 2. Check stock availability // 3. Check if product already in cart // - If yes, update quantity // - If no, add new item // 4. Return success/error message } export function removeFromCart(productId) { // Remove product from cart } export function updateQuantity(productId, newQuantity) { // Update quantity of product in cart // Check stock before updating } export function getCartItems() { // Return all cart items with product details } export function getCartTotal() { // Calculate total price of all items in cart // Return total } export function clearCart() { // Empty the cart }

// cart.js
import { getProductById, checkStock } from './product.js';

let cartItems = [];

export function addToCart(productId, quantity) {
  const product = getProductById(productId);
  if (!product) return 'Product not found';
  if (!checkStock(productId, quantity)) return 'Insufficient stock';

  const existing = cartItems.find(item => item.productId === productId);
  if (existing) {
    if (!checkStock(productId, existing.quantity + quantity)) return 'Insufficient stock';
    existing.quantity += quantity;
  } else {
    cartItems.push({ productId, quantity });
  }

  return 'Added to cart successfully';
}

export function removeFromCart(productId) {
  cartItems = cartItems.filter(item => item.productId !== productId);
  return 'Removed from cart';
}

export function updateQuantity(productId, newQuantity) {
  const item = cartItems.find(i => i.productId === productId);
  if (!item) return 'Product not in cart';
  if (!checkStock(productId, newQuantity)) return 'Insufficient stock';
  item.quantity = newQuantity;
  return 'Quantity updated';
}

export function getCartItems() {
  return cartItems.map(item => {
    const product = getProductById(item.productId);
    return { ...item, ...product };
  });
}

export function getCartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function clearCart() {
  cartItems = [];
}
