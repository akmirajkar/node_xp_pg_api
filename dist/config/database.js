"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const dotenv_js_1 = __importDefault(require("./dotenv.js"));
const User_js_1 = require("../entities/User.js");
const AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: dotenv_js_1.default.DB_HOST,
    port: Number(dotenv_js_1.default.DB_PORT),
    username: dotenv_js_1.default.DB_USERNAME,
    password: dotenv_js_1.default.DB_PASSWORD,
    database: dotenv_js_1.default.DB_DATABASE,
    entities: [User_js_1.User],
    synchronize: true,
    logging: true
});
exports.default = AppDataSource;
//# sourceMappingURL=database.js.map