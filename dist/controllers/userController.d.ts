import { type Request, type Response } from "express";
import { User } from "../entities/User";
interface getupdatedeleteParam {
    id: number;
}
export declare const createUser: (req: Request<User>, res: Response) => Promise<void>;
export declare const getUsers: (req: Request<getupdatedeleteParam>, res: Response) => Promise<void>;
export declare const getUser: (req: Request<getupdatedeleteParam>, res: Response) => Promise<void>;
export declare const updateUser: (req: Request<getupdatedeleteParam>, res: Response) => Promise<void>;
export declare const deleteUser: (req: Request<getupdatedeleteParam>, res: Response) => Promise<void>;
export {};
//# sourceMappingURL=userController.d.ts.map