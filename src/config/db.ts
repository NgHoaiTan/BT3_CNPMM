import mongoose from 'mongoose';

/**
 * Kết nối đến cơ sở dữ liệu MongoDB.
 * Hàm sẽ thoát tiến trình (process.exit(1)) nếu kết nối thất bại.
 */
const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;


    if (!mongoUri) {
      console.error('MONGO_URI is not defined in the environment variables.');
      process.exit(1);
    }
    

    await mongoose.connect(mongoUri);

    console.log('MongoDB connected successfully');
  } catch (error) {

    if (error instanceof Error) {
      console.error(`MongoDB connection failed: ${error.message}`);
    } else {
      console.error('An unknown error occurred during MongoDB connection', error);
    }
    

    process.exit(1);
  }
};

export default connectDB;