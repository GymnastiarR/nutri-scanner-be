import type { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";
import type { AccessTokenPayload } from "../controllers/AuthController";
import CustomError from "../commons/CustomError";

export enum Role {
    USER = "USER",
    ADMIN = "ADMIN",
}

export const authorize = (roles: Role[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (
                !req.headers.authorization &&
                !req.headers.authorization?.startsWith("Bearer")
            ) {
                throw new CustomError(401, {
                    code: "unauthorized",
                    message: "You need to login to access this resource",
                });
            }

            const token = req.headers.authorization.split(" ")[1];

            const payload = verify(
                token,
                process.env.ACCESS_TOKEN_SECRET!
            ) as AccessTokenPayload;

            if (!roles.includes(payload.role)) {
                throw new CustomError(403, {
                    code: "forbidden",
                    message: "Your role is not allowed to access this resource",
                });
            }

            req.user = payload;

            next();
        } catch (error) {
            next(error);
        }
    };
};
