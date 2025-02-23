import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as user from "../models/user";
import * as foodLabel from "../models/foodLabel";

const connection = await mysql.createConnection({
    uri: process.env.DATABASE_URL,
});

export const db = drizzle({
    client: connection,
    schema: { ...user, ...foodLabel },
    mode: "planetscale",
});
