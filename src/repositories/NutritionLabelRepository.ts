import { eq } from "drizzle-orm";
import { db } from "../db";
import { NutritionLabelModel } from "../models/NutritionLabelModel";
import { nutritionLabelTable } from "../schemas/nutritionLabel";

export class NutritionLabelRepository {
  private db = db;

  async insert(nutritionLabel: NutritionLabelModel): Promise<void> {
    await this.db.insert(nutritionLabelTable).values({
      lactose: nutritionLabel.lactose,
      saturatedFat: nutritionLabel.saturatedFat,
      servingSize: nutritionLabel.servingSize,
      sugar: nutritionLabel.sugar,
      totalSugar: nutritionLabel.totalSugar,
      userId: nutritionLabel.userId,
    });
  }

  async insertMany(nutritionLabels: NutritionLabelModel[]): Promise<void> {
    await this.db.insert(nutritionLabelTable).values(nutritionLabels);
  }

  async getNutritionLabelByUserId(
    userId: string
  ): Promise<NutritionLabelModel[]> {
    const result = await this.db
      .select()
      .from(nutritionLabelTable)
      .where(eq(nutritionLabelTable.userId, userId));

    const nutritionLabels = result.map((result) => {
      return new NutritionLabelModel(
        result.userId,
        result.sugar,
        result.saturatedFat,
        result.totalSugar,
        result.servingSize,
        result.lactose,
        result.id,
        result.createdAt
      );
    });

    // const nutritionLabel = new NutritionLabelModel(
    //   result.userId,
    //   result.sugar,
    //   result.saturatedFat,
    //   result.totalSugar,
    //   result.servingSize,
    //   result.lactose,
    //   result.id,
    //   result.createdAt
    // );

    return nutritionLabels;
  }
}
