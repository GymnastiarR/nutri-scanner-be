import type { NextFunction, Request, Response } from "express";
import { db } from "../db";

export default class ProfileController {
    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.user?.id;

            if (!id) {
                throw new Error("User id not found");
            }

            const user = await db.query.usersTable.findFirst({
                where: (user, { eq }) => eq(user.id, id),
            });

            if (!user) {
                throw new Error("User not found");
            }

            res.status(200).json({
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
        } catch (error) {
            next(error);
        }
    }
}
