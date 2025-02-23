import type { NextFunction, Request, Response } from "express";
import AuthValidation from "../validations/AuthValidation";
import { db } from "../db";
import type { ZodIssue } from "zod";
import { usersTable } from "../models/user";
import { sign, verify } from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { Role } from "../middlewares/authorization";

export type AccessTokenPayload = {
    id: string;
    email: string;
    role: Role;
};

export default class AuthController {
    public static async login(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { email, password } = AuthValidation.login.parse(req.body);
            const user = await db.query.usersTable.findFirst({
                where: (user, { eq }) => eq(user.email, email),
            });

            if (!user) {
                throw new Error("Email or password is incorrect");
            }

            const isPasswordMatch = await Bun.password.verify(
                password,
                user.password
            );

            if (!isPasswordMatch) {
                throw new Error("Email or password is incorrect");
            }

            const accessToken = sign(
                {
                    id: user.id,
                    email: user.email,
                    role: Role.USER,
                },
                process.env.ACCESS_TOKEN_SECRET!,
                { expiresIn: "1h" }
            );

            const refreshToken = sign(
                {
                    id: user.id,
                    email: user.email,
                },
                process.env.REFRESH_TOKEN_SECRET!,
                { expiresIn: "7d" }
            );

            await db
                .update(usersTable)
                .set({
                    refreshToken,
                })
                .where(eq(usersTable.email, email));

            res.json({
                message: "Login success",
                data: {
                    accessToken,
                    refreshToken,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { name, email, age, password } =
                AuthValidation.register.parse(req.body);

            const user = await db.query.usersTable.findFirst({
                where: (user, { eq }) => eq(user.email, email),
            });

            const zodErrors: ZodIssue[] = [];

            if (user) {
                zodErrors.push({
                    code: "custom",
                    message: "Email already taken",
                    path: ["email"],
                });
            }

            if (zodErrors.length > 0) {
                throw zodErrors;
            }

            const hashedPassword = await Bun.password.hash(password);

            await db.insert(usersTable).values({
                name,
                email,
                password: hashedPassword,
                age,
            });

            res.json({ message: "Register success" });
        } catch (error) {
            next(error);
        }
    }

    async refreshToken(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.body;

            const payload = verify(
                refreshToken,
                process.env.REFRESH_TOKEN_SECRET!
            ) as { id: string; email: string };

            const user = await db.query.usersTable.findFirst({
                where: (user, { eq }) => eq(user.id, payload.id),
            });

            if (!user || user.refreshToken !== refreshToken) {
                throw new Error("Invalid refresh token");
            }

            const accessToken = sign(
                {
                    id: user.id,
                    email: user.email,
                    role: Role.USER,
                },
                process.env.ACCESS_TOKEN_SECRET!,
                { expiresIn: "1m" }
            );

            res.json({ accessToken });
        } catch (error) {
            next(error);
        }
    }
}
