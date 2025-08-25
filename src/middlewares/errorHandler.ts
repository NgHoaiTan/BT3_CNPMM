import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';


const errorHandler: ErrorRequestHandler = (
  err: Error,
  req: Request, 
  res: Response, 
  next: NextFunction 
): void => {
  
  console.error(err.stack);

  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Gửi phản hồi lỗi về cho client
  res.status(statusCode).json({
    message: err.message || 'Có lỗi xảy ra trên server!',
    
    stack: process.env.NODE_ENV === 'development' ? err.stack : '',
  });
};

export default errorHandler;