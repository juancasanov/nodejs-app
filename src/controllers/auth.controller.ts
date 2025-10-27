import { Request, Response } from "express";
import { UserDocument } from "../models";
import { authService } from "../services";
import { Login } from "../interfaces";

class AuthController {
    public async login(req: Request, res: Response) {
            try {
                const user: UserDocument | undefined = await authService.login(req.body as Login);
                res.json(user);
            } catch (error) {
                if (error instanceof ReferenceError) {
                    res.status(401).json("Not Authorized");
                }
                res.status(500).json(error);
            }
        }
}

export const authController = new AuthController();