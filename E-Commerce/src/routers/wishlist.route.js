import { Router } from "express";
import { fetchWishList, toggleWishListProduct } from "../controller/wishlist.controller.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";

const wishListRoute = Router();

wishListRoute.get('/fetch-wishlist', verifyToken, fetchWishList);

wishListRoute.put('/toggle-wishlist-product/', verifyToken, toggleWishListProduct);

export default wishListRoute;