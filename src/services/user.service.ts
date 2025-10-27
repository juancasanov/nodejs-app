import bcrypt from "bcrypt";

import { UserInput, UserInputUpdate } from "../interfaces";
import { UserDocument, UserModel } from "../models";

class UserService {
    public async create(userInput: UserInput): Promise<UserDocument> {
        try {
            process.loadEnvFile();
            const userExists: UserDocument | null = await this.findByEmail(userInput.email);
            if (userExists !== null) {
                throw new ReferenceError();
            }
            if (userInput.password) {
                //const secret = process.env.SECRET || "";
                userInput.password = await bcrypt.hash(userInput.password, 10);
            }
            return UserModel.create(userInput);
        } catch (error) {
            throw error;
        }
    }

    public findByEmail(email: string, password: boolean = false): Promise<UserDocument | null> {
        return UserModel.findOne({email}, {password});
    };

    public async update(id: string, userInput: UserInputUpdate): Promise<UserDocument | null> {
        try {
            const user: UserDocument | null = await UserModel.findOneAndUpdate({_id: id}, userInput, {returnOriginal: false});
            return user;
        } catch (error) {
            throw error;
        }
    }

    public async getAll(): Promise<Array<UserDocument> | null> {
        try {
            const userList: Array<UserDocument> | null = await UserModel.find({});
            return userList;
        } catch (error) {
            throw error;
        }
    }

    public getOne(id: string): Promise<UserDocument | null> {
        const user = UserModel.findById(id);
        return user;
    }

    public async delete(id: string): Promise<UserDocument | null> {
        try {
            const user: UserDocument | null = await UserModel.findOneAndDelete({_id: id});
            return user;
        } catch (error) {
            throw error;
        }
    }
}

export const userService = new UserService();