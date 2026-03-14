import express from 'express';
import dotenv from 'dotenv';
import productRouter from './routes/productRoute.js';
import dbconnect from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded({ extended: true }));

app.use('/admin/products', productRouter);

const startServer = async () => {
    await dbconnect();
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
};

startServer();