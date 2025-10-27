
import { UserInput, UserInputUpdate } from "../interfaces/user.interface.js";
import { UserDocument } from "../models/user.model.js";
import { userService } from "../services/user.service.js";

export const resolvers = {
    Query: {
        users: async (_root: any) => userService.getAll(),
        user: async (_root: any, params: any) => {
            const user: UserDocument | null = await userService.getOne(params.id);
            return user;
        }
    },
    Mutation: {
        createUser: async (_root: any, params: any) => {
            const userOutput: UserDocument = await userService.create(params.input as UserInput);
            return userOutput;
        },
        updateUser: async (_root: any, params: any) => {
            const userOutput: UserDocument = await userService.update(params.id, params.input as UserInputUpdate);
            return userOutput;
        },
        deleteUser: async (_root: any, params: any) => {
            const userOutput: UserDocument = await userService.delete(params.id);
            return userOutput;
        }
    }
}