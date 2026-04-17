import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import verifyRole from "../middleware/verifyRole.middleware.js";
import { addSubCategory, deleteSubCategory, fetchSubCategory, updateSubCategory } from "../controller/subCategory.controller.js";

const subcategoryRoute = Router();

subcategoryRoute.post('/add-sub-category', verifyToken, verifyRole("admin"), addSubCategory)

subcategoryRoute.get('/fetch-sub-category', verifyToken, fetchSubCategory);

subcategoryRoute.put('/update-sub-category/:id',verifyToken, verifyRole('admin'), updateSubCategory)

subcategoryRoute.delete('/delete-sub-category/:id',verifyToken, verifyRole('admin'), deleteSubCategory)

export default subcategoryRoute