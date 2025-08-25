import * as dotenv from 'dotenv';
import app from './src/app.ts'; // Import app từ file app.ts
import connectDB from './src/config/db.ts'; // Import hàm kết nối DB


dotenv.config();


const PORT: string | number = process.env.PORT || 3000;


const startServer = async () => {
  try {
   
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running in ${process.env.NODE_ENV} mode on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to the database. Server is not starting.');
    if (error instanceof Error) {
        console.error(error.message);
    }
    process.exit(1); 
  }
};


startServer();