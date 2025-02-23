import { password } from "bun";
import { z } from "zod";

export default class ScanLabelValidation {
    static scan = z.object({
        image: z.string().base64(),
    });

    static create = z.object({
        servingSize: z.number().int().positive(),
        sugar: z.number().int().positive(),
        totalSugar: z.number().int().positive(),
        lactose: z.number().int().positive(),
        saturatedFat: z.number().int().positive(),
        grade: z.enum(["A", "B", "C", "D"]),
    });
}
