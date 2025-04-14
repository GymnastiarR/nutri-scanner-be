import type { NextFunction, Request, Response } from "express";
import AuthValidation from "../validations/AuthValidation";
import { db } from "../db";
import type { ZodIssue } from "zod";
import { usersTable } from "../schemas/user";
import { sign, verify } from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { Role } from "../middlewares/authorization";
import type { AuthUseCase } from "../usecases/AuthUseCase";

export type AccessTokenPayload = {
  id: string;
  email: string;
  role: Role;
};

export default class AuthController {
  constructor(private authUseCase: AuthUseCase) {}

  public async login(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { email, password } = AuthValidation.login.parse(req.body);

      const accessToken = await this.authUseCase.login(email, password);

      res.json({
        message: "Login success",
        data: {
          accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        throw new Error("User id not found");
      }

      await db
        .update(usersTable)
        .set({
          refreshToken: null,
        })
        .where(eq(usersTable.id, userId));

      res.json({ message: "Logout success" });
    } catch (error) {
      next(error);
    }
  }

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password } = AuthValidation.register.parse(req.body);

      // await this.authUseCase.register(name, email, password);
      await this.authUseCase.register(name, email, password);

      res.json({ message: "Register success" });
    } catch (error) {
      next(error);
    }
  }

  // static async refreshToken(req: Request, res: Response, next: NextFunction) {
  //   try {
  //     const { refreshToken } = req.body;

  //     console.log(refreshToken);

  //     const payload = verify(
  //       refreshToken,
  //       process.env.REFRESH_TOKEN_SECRET!
  //     ) as { id: string; email: string };

  //     const user = await db.query.usersTable.findFirst({
  //       where: (user, { eq }) => eq(user.id, payload.id),
  //     });

  //     if (!user || user.refreshToken !== refreshToken) {
  //       throw new Error("Invalid refresh token");
  //     }

  //     const accessToken = sign(
  //       {
  //         id: user.id,
  //         email: user.email,
  //         role: Role.USER,
  //       },
  //       process.env.ACCESS_TOKEN_SECRET!,
  //       { expiresIn: "1m" }
  //     );

  //     res.json({ accessToken });
  //   } catch (error) {
  //     next(error);
  //   }
  // }
}
