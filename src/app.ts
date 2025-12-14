import "reflect-metadata";
import express, { type Application } from 'express';
import AppDataSource from "./config/database";
import userRoutes from "./routes/userRoutes";

const app: Application = express();

app.use(express.json());

//Routes
app.use('/api/users', userRoutes);

AppDataSource.initialize()
    .then(() => {
        console.log('Data Source has been initialized!');
    })
    .catch((err ) =>{
         console.error('Error during Database initialized!', err);
    });

export default app;
