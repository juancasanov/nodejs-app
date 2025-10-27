import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { Login } from "../interfaces";
import { UserDocument } from "../models";
import { userService } from "./user.service";

class AuthService {
    public async login(userLogin: Login): Promise<any> {
        const userExists: UserDocument | null = await userService.findByEmail(userLogin.email, true);
        if (userExists === null) {
            throw new ReferenceError("Not Authorized");
        }
        const isMatch: boolean = await bcrypt.compare(userLogin.password, userExists.password);
        if (!isMatch === null) {
            throw new ReferenceError("Not Authorized");
        }
        return {
            user: {
                id: userExists.id,
                email: userExists.email,
                name: userExists.name,
                roles: ["admin"]
            },
            token: await this.generateToken(userExists)
        }
    }

    public async generateToken(user: UserDocument): Promise<string> {
        if (user === null) {
            throw new Error();
        } else {
            return jwt.sign(
                {
                    user: {
                        id: user.id,
                        email: user.email,
                        name: user.name
                    }
                },
                process.env.SECRET || "secret_key",
                { expiresIn: "10m" }
            );
        };
    }
}

export const authService = new AuthService();