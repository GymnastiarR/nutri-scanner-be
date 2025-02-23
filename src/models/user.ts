import { int, mysqlTable, serial, text, varchar } from "drizzle-orm/mysql-core";
// import Bun from "bun";
import { v4 as uuidv4 } from "uuid";
import { foodLabelsTable } from "./foodLabel";
import { relations } from "drizzle-orm";

export const usersTable = mysqlTable("users_table", {
    id: varchar({ length: 256 }).primaryKey().$defaultFn(uuidv4),
    name: varchar({ length: 255 }).notNull(),
    age: int().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    refreshToken: text(),
    password: varchar({ length: 255 }).notNull(),
});

export const usersRelation = relations(usersTable, ({ many }) => ({
    foodLabels: many(foodLabelsTable),
}));
