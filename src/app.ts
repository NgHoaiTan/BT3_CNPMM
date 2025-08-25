import path from 'path';
import express, { Application } from 'express';
import methodOverride from 'method-override';

import userRoutes from './routes/user.routes';
import errorHandler from './middlewares/errorHandler';

const app: Application = express();

// --- Cấu hình View Engine (EJS) ---
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

app.use(express.json());


app.use(methodOverride('_method'));

app.use('/', userRoutes);


app.use(errorHandler);


export default app;