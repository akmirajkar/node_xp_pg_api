import "reflect-metadata";
import {DataSource} from 'typeorm';
import dotenv from './dotenv.js';
import {User} from '../entities/User.js';

const AppDataSource = new DataSource({
    type: "postgres",
    host : dotenv.DB_HOST,
    port: Number(dotenv.DB_PORT),
    username : dotenv.DB_USERNAME,
    password: dotenv.DB_PASSWORD,
    database: dotenv.DB_DATABASE,
    entities: [User],
    synchronize: true,
    logging: true
    

});


export default AppDataSource;