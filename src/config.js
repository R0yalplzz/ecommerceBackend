import { config } from "dotenv";

config();
export const port = process.env.PORT || 3000;
export const dbURL = process.env.DB_URL;
export const secretKey = process.env.SECRETKEY;
export const user = process.env.USER;
export const pass = process.env.PASS;
export const url = process.env.URL;
