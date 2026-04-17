import { Router } from "express";
import { addProduct, deleteProduct, fetchProduct, updateProduct } from "../controller/product.controller.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import verifyRole from "../middleware/verifyRole.middleware.js";
import { image } from "../middleware/multer.middleware.js";

const productRoute = Router();

productRoute.post('/add-product', verifyToken, verifyRole('admin'), image.array('productImage', 10) ,addProduct);

productRoute.put('/update-product/:id', verifyToken, verifyRole('admin'), image.array('productImage', 10), updateProduct);

productRoute.delete('/delete-product/:id', verifyToken, verifyRole('admin'), deleteProduct);

productRoute.get('/fetch-product', verifyToken, fetchProduct);

export default productRoute;