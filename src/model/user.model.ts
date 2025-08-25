import { Schema, model, Document } from 'mongoose';

// 1. Tạo một Interface để định nghĩa cấu trúc của một User document
// Interface này sẽ bao gồm tất cả các thuộc tính trong schema của bạn.
// 'extends Document' giúp kết hợp các thuộc tính của Mongoose (ví dụ: _id, __v)
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  age: number;
}

// 2. Tạo Schema, sử dụng generic <IUser> để liên kết nó với Interface
// Điều này giúp Mongoose và TypeScript hiểu rằng các document được tạo từ schema này
// sẽ có cấu trúc của IUser.
const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
}, {
  // Tùy chọn: Tự động thêm createdAt và updatedAt
  timestamps: true 
});

// 3. Tạo và export Model, cũng sử dụng generic <IUser>
// Model này sẽ được sử dụng để tương tác với collection 'users' trong MongoDB.
const UserModel = model<IUser>('User', userSchema);

export default UserModel;