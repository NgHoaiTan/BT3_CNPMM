import { Router } from 'express';
import * as userController from '../controller/user.controller';


const router: Router = Router();

// GET / -> Lấy tất cả user (trang chủ)
router.get('/', userController.getAllUsers);

// GET /new -> Hiển thị form tạo user mới
router.get('/new', userController.getNewUserForm);

// POST / -> Tạo user mới từ form
router.post('/', userController.createUser);

// GET /:id -> Lấy chi tiết một user
router.get('/:id', userController.getUserDetail);

// GET /:id/edit -> Hiển thị form chỉnh sửa user
router.get('/:id/edit', userController.getEditUserForm);

// PUT /:id -> Cập nhật user
router.put('/:id', userController.updateUser);

// DELETE /:id -> Xóa user
router.delete('/:id', userController.deleteUser);

export default router;