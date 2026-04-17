import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import { addToCart, getCart, removeCartItem } from "../controller/cart.controller.js";

const cartRoute = Router();

cartRoute.post('/add-to-cart', verifyToken, addToCart);

cartRoute.get('/get-cart', verifyToken, getCart);

cartRoute.put('/remove-cart-item', verifyToken, removeCartItem);

export default cartRoute;