import {response, type Request, type Response} from "express";
import {User} from "../entities/User";
import AppDataSource  from '../config/database'; 
import { StatusCodes } from 'http-status-codes'; 

interface getupdatedeleteParam {
    id: number;
}

export const createUser = async (
    req: Request <User>,
    res: Response
): Promise<void> => {
    const { firstName, lastName, email, password } = req.body;
    try
    {
        const user = new User();
        user.firstName = firstName;
        user.lastName = lastName;
        user.email = email;
        user.password = password;

        const userRepository = AppDataSource.getRepository(User);
        const savedUser = await userRepository.save(user);
        res.status(StatusCodes.CREATED).json(savedUser);

    
    }catch(err : any){
        res.status(500).json({ message: err.message});
    }
}

export const getUsers = async (
    req: Request<getupdatedeleteParam>, 
    res: Response
) : Promise<void> =>{
    try{
        const userRepository = AppDataSource.getRepository(User);
        const users: User[] = await userRepository.find();
        if(users){
            res.status(StatusCodes.OK).json(users);
        }else{
            res.status(StatusCodes.NOT_FOUND).json({message: "User not found"});
        }
    }
    catch(err: any){
        res.status(500).json({ message: err.message});
    }
}


export const getUser = async (
    req: Request<getupdatedeleteParam>, 
    res: Response
) : Promise<void> =>{
    try{
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOneBy({ id: req.params.id });
        if(user){
            res.status(StatusCodes.OK).json(user);
        }else{
            res.status(StatusCodes.NOT_FOUND).json({message: "User not found"});
        }
    }
    catch(err: any){
        res.status(500).json({ message: err.message});
    }
}

export const updateUser = async (
    req: Request<getupdatedeleteParam>, 
    res: Response
) : Promise<void> =>{

    try{
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOneBy({ id: req.params.id });
        if(user){
            userRepository.merge(user, req.body);
            const updateUser = await(userRepository.save(user));
            res.status(StatusCodes.OK).json(updateUser);
        }else{
            res.status(StatusCodes.NOT_FOUND).json({message: "User not found"});
        }
    }
    catch(err: any){
        res.status(500).json({ message: err.message});
    }
}

export const deleteUser = async (
    req: Request<getupdatedeleteParam>, 
    res: Response
) : Promise<void> =>{

    try{
        const userRepository = AppDataSource.getRepository(User);
        const result = await userRepository.delete({ id: req.params.id });
        if(result.affected){
            res.status(StatusCodes.OK).json({ message: 'User deleted'});
        }else{
            res.status(StatusCodes.NOT_FOUND).json({message: "User not found"});
        }
    }
    catch(err: any){
        res.status(500).json({ message: err.message});
    }
}