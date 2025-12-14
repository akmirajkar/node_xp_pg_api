"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUser = exports.getUsers = exports.createUser = void 0;
const User_1 = require("../entities/User");
const database_1 = __importDefault(require("../config/database"));
const http_status_codes_1 = require("http-status-codes");
const createUser = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    try {
        const user = new User_1.User();
        user.firstName = firstName;
        user.lastName = lastName;
        user.email = email;
        user.password = password;
        const userRepository = database_1.default.getRepository(User_1.User);
        const savedUser = await userRepository.save(user);
        res.status(http_status_codes_1.StatusCodes.CREATED).json(savedUser);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.createUser = createUser;
const getUsers = async (req, res) => {
    try {
        const userRepository = database_1.default.getRepository(User_1.User);
        const users = await userRepository.find();
        if (users) {
            res.status(http_status_codes_1.StatusCodes.OK).json(users);
        }
        else {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ message: "User not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getUsers = getUsers;
const getUser = async (req, res) => {
    try {
        const userRepository = database_1.default.getRepository(User_1.User);
        const user = await userRepository.findOneBy({ id: req.params.id });
        if (user) {
            res.status(http_status_codes_1.StatusCodes.OK).json(user);
        }
        else {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ message: "User not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getUser = getUser;
const updateUser = async (req, res) => {
    try {
        const userRepository = database_1.default.getRepository(User_1.User);
        const user = await userRepository.findOneBy({ id: req.params.id });
        if (user) {
            userRepository.merge(user, req.body);
            const updateUser = await (userRepository.save(user));
            res.status(http_status_codes_1.StatusCodes.OK).json(updateUser);
        }
        else {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ message: "User not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const userRepository = database_1.default.getRepository(User_1.User);
        const result = await userRepository.delete({ id: req.params.id });
        if (result.affected) {
            res.status(http_status_codes_1.StatusCodes.OK).json({ message: 'User deleted' });
        }
        else {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ message: "User not found" });
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=userController.js.map