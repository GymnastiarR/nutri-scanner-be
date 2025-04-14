import { reset } from "drizzle-seed";
import { db } from "../../db/index";
import {
  nutritionLabelTable,
  foodLabelsRelation,
} from "../../schemas/nutritionLabel";
import { usersRelation, usersTable } from "../../schemas/user";
import { sql } from "drizzle-orm";

await reset(db, {
  usersTable,
  usersRelation,
  nutritionLabelTable,
  foodLabelsRelation,
});

await db.execute(sql`DROP SCHEMA public CASCADE;`);
await db.execute(sql`CREATE SCHEMA public;`);
