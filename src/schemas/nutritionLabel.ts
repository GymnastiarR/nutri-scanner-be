import { int, mysqlTable, timestamp, varchar } from "drizzle-orm/mysql-core";
import { v4 as uuidv4 } from "uuid";
import { usersTable } from "./user";
import { relations } from "drizzle-orm";

export const nutritionLabelTable = mysqlTable("nutrition_labels_table", {
  id: varchar({ length: 256 }).primaryKey().$defaultFn(uuidv4),

  userId: varchar({ length: 256 })
    .notNull()
    .references(() => usersTable.id),

  sugar: int().notNull(),
  saturatedFat: int().notNull(),
  totalSugar: int().notNull(),
  servingSize: int().notNull(),
  lactose: int().notNull(),

  createdAt: timestamp().notNull().defaultNow(),
});

export const foodLabelsRelation = relations(nutritionLabelTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [nutritionLabelTable.userId],
    references: [usersTable.id],
  }),
}));
