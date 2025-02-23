import { drizzle } from "drizzle-orm/mysql2";
import { reset, seed } from "drizzle-seed";
import { usersRelation, usersTable } from "../../models/user";
import { foodLabelsRelation, foodLabelsTable } from "../../models/foodLabel";
import type { count } from "drizzle-orm";

async function main() {
    const password = await Bun.password.hash("password");
    const db = drizzle(process.env.DATABASE_URL!);
    await reset(db, {
        usersTable,
        usersRelation,
        foodLabelsRelation,
        foodLabelsTable,
    });

    await seed(db, {
        usersTable,
        usersRelation,
        foodLabelsRelation,
        foodLabelsTable,
    }).refine((f) => ({
        usersTable: {
            columns: {
                id: f.uuid(),
                name: f.fullName(),
                age: f.int({
                    minValue: 14,
                    maxValue: 52,
                }),
                email: f.email(),
                password: f.default({ defaultValue: password }),
                refreshToken: f.default({ defaultValue: null }),
            },
            count: 4,
            with: {
                foodLabelsTable: 4,
            },
        },
    }));
}
main();
