import "express";
import type { AccessTokenPayload } from "../controllers/AuthController";

declare module "express" {
    export interface Request {
        user?: AccessTokenPayload;
    }
}
