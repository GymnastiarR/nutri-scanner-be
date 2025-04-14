import type { NextFunction, Request, Response } from "express";
import ScanLabelValidation from "../validations/ScanLabelValidation";
import axios from "axios";
import fs from "node:fs";
import { NutritionLabelUseCase } from "../usecases/NutritionLabelUseCase";

export default class NutritionLabelController {
  constructor(private nutritionLabelUseCase: NutritionLabelUseCase) {}

  async scan(req: Request, res: Response, next: NextFunction) {
    try {
      const { image } = ScanLabelValidation.scan.parse(req.body);

      // fs.writeFile("./test.txt", image, (err) => {
      //   if (err) {
      //     console.error(err);
      //   } else {
      //     console.log("success");
      //     // file written successfully
      //   }
      // });

      const nutritionLabel = await this.nutritionLabelUseCase.scan(image);

      console.log(nutritionLabel);

      res.status(200).json({
        data: nutritionLabel,
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        throw new Error("User id not found");
      }

      const { sugar, totalSugar, servingSize, lactose, saturatedFat } =
        ScanLabelValidation.create.parse(req.body);

      await this.nutritionLabelUseCase.save(
        userId,
        lactose,
        saturatedFat,
        servingSize,
        sugar,
        totalSugar
      );

      res.status(201).json({
        message: "Food label created",
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        throw new Error("User id not found");
      }

      const nutritionLabels =
        await this.nutritionLabelUseCase.getNutritionLabelByUserId(userId);

      // const history = await db.query.foodLabelsTable.findMany({
      //   where: (foodLabel, { eq }) => eq(foodLabel.userId, id),
      // });

      if (!nutritionLabels) {
        throw new Error("History not found");
      }

      res.status(200).json({
        data: nutritionLabels,
      });
    } catch (error) {
      next(error);
    }
  }

  async sync(req: Request, res: Response, next: NextFunction) {
    try {
      console.log("Here");
      const nutritionLabels = ScanLabelValidation.sync.parse(req.body);

      const userId = req.user?.id;

      if (!userId) {
        throw new Error("User id not found");
      }

      await this.nutritionLabelUseCase.saveMany(nutritionLabels);

      res.status(200).json({
        message: "Food labels created",
      });
    } catch (error) {
      next(error);
    }
  }
}
