import express from 'express';
import morgan from 'morgan';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import User from '../models/user';

import productRoutes from './product';
import categoryRoutes from './category';
import ownerRoutes from './owner';
import userRoutes from './auth';
import reviewRoutes from './review';
import addressRoutes from './address';
import paymentRoutes from './payment';
import orderRoutes from './order';
import { default as searchRoutes } from './search.mjs';

// mongoose.set('useFindAndModify', false);
// mongoose.set('useNewUrlParser', true);
// mongoose.set('useCreateIndex', true);
// mongoose.set('useUnifiedTopology', true);
mongoose.set('strictQuery', true)

dotenv.config();

const app = express();

// debugger
mongoose.connect(process.env.DATABASEURI)
  .then(() => {
    console.log('Connected to the database');
  })
  .catch(err => {
    console.log(err);
  });

// Middlewares
app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

/* app.get('/api/', (req, res) => {
  res.json('Hello World from express server...!');
}); */

app.use(productRoutes);
/* app.use(categoryRoutes);
app.use(ownerRoutes);
app.use(userRoutes);
app.use(reviewRoutes);
app.use(addressRoutes);
app.use(paymentRoutes);
app.use(orderRoutes);
app.use(searchRoutes); */

export default fromNodeMiddleware(app)