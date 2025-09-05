import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import mediaRoutes from './src/routes/media.js';

dotenv.config();
const app = express();
app.use(express.json());

app.use('/media', mediaRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    app.listen(process.env.PORT || 3000, ()=>{
        console.log(`Server running on port ${process.env.PORT || 3000}`);
    });
})
.catch((error) => {
    console.error('Database connection error:', error);
});