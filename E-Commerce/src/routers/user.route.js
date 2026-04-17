import { Router } from 'express'
import { verifyToken } from '../middleware/verifyToken.middleware.js';
import { changePassword, deleteUser, fetchUser, updateUser } from '../controller/user.controller.js';
import { image } from '../middleware/multer.middleware.js';

const userRouter = Router();

userRouter.put('/update-user', verifyToken, image.single('profileImage'),updateUser);

userRouter.delete('/delete-user', verifyToken, deleteUser);

userRouter.get('/fetch-user', verifyToken, fetchUser);

userRouter.put('/change-password', verifyToken, changePassword);

export default userRouter