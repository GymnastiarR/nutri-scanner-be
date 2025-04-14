import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as user from "../schemas/user";
import * as foodLabel from "../schemas/nutritionLabel";

console.log("Here");

const connection = await mysql.createConnection({
  uri: process.env.DATABASE_URL!,
});

export const db = drizzle({
  client: connection,
  schema: { ...user, ...foodLabel },
  mode: "planetscale",
});
