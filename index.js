import cors from 'cors';
import express from 'express';
import  dotenv from 'dotenv'
import { connectDb } from './config/dbase.js';
import userRoutes from './routes/userRoute.js';
import taskRoutes from './routes/taskRoute.js';
import errorHandler from './middleware/errorHandler.js';
import { limiter } from './config/rateLimiter.js';



dotenv.config()

const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(express.static('public'));

app.use('/api', limiter);

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/tasks', taskRoutes);

app.use(errorHandler)


const PORT = process.env.PORT || 4500


app.listen(PORT, (err) => {
    if (err) {
        console.error('Failed to start server:', err);
        return;
    }
    console.log('listening at ' + PORT);
        connectDb();
});


