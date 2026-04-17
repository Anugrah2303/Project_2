import { Router } from "express";
import { addCategory, deleteCategory, fetchCategory, updateCategory } from "../controller/category.controller.js";
import { image } from "../middleware/multer.middleware.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import verifyRole from "../middleware/verifyRole.middleware.js";

const categoryRouter = Router();

categoryRouter.post('/add-category', verifyToken, verifyRole("admin"),image.single('categoryImage'), addCategory);

categoryRouter.get('/fetch-category', verifyToken, fetchCategory);

categoryRouter.put('/update-category/:id', verifyToken, verifyRole('admin'), image.single('categoryImage'), updateCategory)

categoryRouter.delete('/delete-category/:id', verifyToken, verifyRole('admin'), deleteCategory);

export default categoryRouter;