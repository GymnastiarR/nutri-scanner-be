import type { NextFunction, Request, Response } from "express";
import { db } from "../db";
import ProfileValidation from "../validations/ProfileValidation";
import { usersTable } from "../schemas/user";
import { eq } from "drizzle-orm";
import type { ProfileUseCase } from "../usecases/ProfileUseCase";
import CustomError from "../commons/CustomError";

export default class ProfileController {
  constructor(private profileUseCase: ProfileUseCase) {}

  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.user?.id;

      if (!id) {
        throw new CustomError(401, {
          code: "user_not_found",
          message: "User Not Found",
        });
      }

      const user = await this.profileUseCase.get(id);

      res.status(200).json({
        status: "success",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = ProfileValidation.update.parse(req.body);

      const userId = req.user?.id;

      if (!userId) {
        throw new Error("User Not Found");
      }

      await this.profileUseCase.update(userId, { name });

      res.status(200).json({
        message: "Profile Update Success",
      });
    } catch (error) {
      next(error);
    }
  }
}
