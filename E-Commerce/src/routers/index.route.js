import { Router } from "express";
import { image } from "../middleware/multer.middleware.js";
import { loginUser, registerUser } from "../controller/user.controller.js";
import userRouter from "./user.route.js";
import categoryRouter from "./category.route.js";
import subcategoryRoute from "./subCategory.route.js";
import productRoute from "./product.route.js";
import cartRoute from "./cart.route.js";
import wishListRoute from "./wishlist.route.js";

const router = Router();

// Register user
router.post('/register', image.single('profileImage'), registerUser);

// User Login
router.post('/login', loginUser);

// User CRUD
router.use('/user', userRouter);

// Category
router.use('/category', categoryRouter);

// sub category
router.use('/sub-category', subcategoryRoute);

// product
router.use('/product', productRoute);

// cart
router.use('/cart', cartRoute);

// wish list
router.use('/wishlist', wishListRoute);

export default router;