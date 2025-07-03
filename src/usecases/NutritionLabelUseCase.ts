import axios from "axios";
import { NutritionLabelModel } from "../models/NutritionLabelModel";
import type { NutritionLabelRepository } from "../repositories/NutritionLabelRepository";
import { v4 as uuidv4 } from "uuid";
import {config} from "dotenv";

config();

export class NutritionLabelUseCase {
  static target = process.env.WORKFLOW_API || "https://gymnastiarramadhan.us-east-1.aws.modelbit.com/v1/nutri_scanner/latest";

  constructor(private nutritionLabelRepository: NutritionLabelRepository) {}

  async scan(image: string): Promise<NutritionLabelModel> {
    const result = await axios.post<{
      data: {
        lactose: number;
        serving_size: number;
        sugar: number;
        total_sugar: number;
        saturated_fat: number;
      };
    }>(NutritionLabelUseCase.target, {
      data: image,
    });

    const data = result.data.data;

    const uuid = uuidv4();

    const nutritionLabel = new NutritionLabelModel(
      uuid,
      data.sugar,
      data.saturated_fat,
      data.total_sugar,
      data.serving_size,
      data.lactose
    );
    return nutritionLabel;
  }

  async getNutritionLabelByUserId(
    userId: string
  ): Promise<NutritionLabelModel[]> {
    return await this.nutritionLabelRepository.getNutritionLabelByUserId(
      userId
    );
  }

  async save(
    userId: string,
    lactose: number,
    saturatedFat: number,
    servingSize: number,
    sugar: number,
    totalSugar: number
  ): Promise<void> {
    const nutritionLabel = new NutritionLabelModel(
      userId,
      lactose,
      saturatedFat,
      servingSize,
      sugar,
      totalSugar
    );

    this.nutritionLabelRepository.insert(nutritionLabel);
    // await this.nutritionLabelRepository.insert(nutritionLabel);
  }

  async saveMany(nutritionLabels: NutritionLabelModel[]): Promise<void> {
    await this.nutritionLabelRepository.insertMany(nutritionLabels);
    // await this.nutritionLabelRepository.insertMany(nutritionLabels);
  }
}
