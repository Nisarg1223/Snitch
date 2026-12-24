import { Router } from 'express';
import { authenticateUser } from '../middlewares/auth.middleware.js';
import { validateAddToCart,validateIncrementCartItemQuantity, validateDecrementCartItemQuantity,validateDeleteCartItem } from '../validator/card.validator.js';
import { addToCart, getCart,IncrementCartItemQuantity,DecrementCartItemQuantity,deleteCartItem,createOrderController,verifyPaymentController} from '../controllers/cart.controller.js';

const cartRouter = Router();

// Specific routes MUST come before dynamic /:productId/:variantId routes
cartRouter.get('/', authenticateUser, getCart);

// payment
cartRouter.post("/payment/create/order", authenticateUser, createOrderController);
cartRouter.post("/payment/verify", authenticateUser, verifyPaymentController);

cartRouter.post('/add/:productId/:variantId', authenticateUser, validateAddToCart, addToCart);
cartRouter.post('/add/:productId', authenticateUser, validateAddToCart, addToCart);
cartRouter.patch('/quantity/increment/:productId/:variantId', authenticateUser, validateIncrementCartItemQuantity, IncrementCartItemQuantity);
cartRouter.patch('/quantity/increment/:productId', authenticateUser, validateIncrementCartItemQuantity, IncrementCartItemQuantity);
cartRouter.patch('/quantity/decrement/:productId/:variantId', authenticateUser, validateDecrementCartItemQuantity, DecrementCartItemQuantity);
cartRouter.patch('/quantity/decrement/:productId', authenticateUser, validateDecrementCartItemQuantity, DecrementCartItemQuantity);
// 🗑️ Delete item from cart (with & without variantId)
cartRouter.delete('/remove/:productId/:variantId', authenticateUser, validateDeleteCartItem, deleteCartItem);
cartRouter.delete('/remove/:productId', authenticateUser, validateDeleteCartItem, deleteCartItem);

// Dynamic catch-all add routes (kept last so they never intercept /payment/*)
cartRouter.post('/:productId/:variantId', authenticateUser, validateAddToCart, addToCart);
cartRouter.post('/:productId', authenticateUser, validateAddToCart, addToCart);

export default cartRouter;
