import { Request, Response } from 'express';
import UserModel, { IUser } from '../model/user.model'; // Import cả Model và Interface IUser

// Lấy tất cả users
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users: IUser[] = await UserModel.find();
    // res.render() là một phương thức của Express, TypeScript đã hiểu nó
    res.render('home', { users });
  } catch (error) {
    console.error(error);
    res.status(500).send('Lỗi server');
  }
};

// Hiển thị form tạo user mới
export const getNewUserForm = (req: Request, res: Response): void => {
  res.render('user_form', { user: {}, action: '/users' });
};

// Lấy chi tiết một user
export const getUserDetail = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const user: IUser | null = await UserModel.findById(req.params.id);
    if (!user) {
      res.status(404).send('User không tồn tại');
      return; // Thêm return để kết thúc hàm tại đây
    }
    res.render('user_detail', { user });
  } catch (error) {
    console.error(error);
    res.status(500).send('Lỗi server');
  }
};

// Hiển thị form chỉnh sửa user
export const getEditUserForm = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) {
        res.status(404).send('User không tồn tại');
        return;
    }
    res.render('user_form', { user, action: `/users/${user._id}?_method=PUT` });
  } catch (error) {
    console.error(error);
    res.status(500).send('Lỗi server');
  }
};

// Cập nhật user
export const updateUser = async (req: Request<{ id: string }, {}, IUser>, res: Response): Promise<void> => {
  try {
    const { name, email, password, age } = req.body;
    await UserModel.findByIdAndUpdate(req.params.id, { name, email, password, age });
    res.redirect(`/users/${req.params.id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Lỗi server');
  }
};

// Xóa user
export const deleteUser = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    await UserModel.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Lỗi server');
  }
};

// Tạo user mới
export const createUser = async (req: Request<{}, {}, IUser>, res: Response): Promise<void> => {
  try {
    // req.body sẽ được TypeScript kiểm tra để đảm bảo nó có các thuộc tính của IUser
    const { name, email, password, age } = req.body;

    // Lưu vào DB
    const newUser: IUser = await UserModel.create({ name, email, password, age });
    console.log('User mới đã lưu:', newUser);

    res.redirect('/');
  } catch (error) {
    console.error('Lỗi khi tạo user:', error);
    res.status(500).send('Lỗi server');
  }
};