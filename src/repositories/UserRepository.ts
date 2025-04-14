import type { MySql2Database } from "drizzle-orm/mysql2";
import { UserModel } from "../models/UserModel";
import { usersTable } from "../schemas/user";
import { eq } from "drizzle-orm";
import { db } from "../db";

export class UserRepository {
  private db = db;
  constructor() {}

  async insert(user: UserModel) {
    await this.db
      .insert(usersTable)
      .values({
        email: user.email,
        name: user.name,
        password: user.password,
      })
      .execute();
  }

  async getUserById(id: string): Promise<UserModel> {
    const [result] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    const user = new UserModel(
      result.id,
      result.name,
      result.email,
      result.password
    );

    return user;
  }

  async getUserByEmail(email: string): Promise<UserModel | null> {
    const [result] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!result) {
      return null;
    }

    const user = new UserModel(
      result.id,
      result.name,
      result.email,
      result.password
    );

    return user;
  }

  async updateUser(id: string, data: { name: string }): Promise<void> {
    await this.db
      .update(usersTable)
      .set({
        name: data.name,
      })
      .where(eq(usersTable.id, id));
  }
}
