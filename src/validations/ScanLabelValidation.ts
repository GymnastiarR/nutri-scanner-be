import { password } from "bun";
import { z } from "zod";

export default class ScanLabelValidation {
  static scan = z.object({
    image: z.string().base64(),
  });

  static create = z.object({
    servingSize: z
      .string()
      .superRefine((value, ctx) => {
        if (isNaN(Number(value))) {
          ctx.addIssue({
            code: "custom",
            message: "Serving Size must be a number",
            path: ["servingSize"],
          });
        }
      })
      .transform((value) => Number(value))
      .or(z.number().int()),
    sugar: z
      .string()
      .superRefine((value, ctx) => {
        if (isNaN(Number(value))) {
          ctx.addIssue({
            code: "custom",
            message: "Sugar must be a number",
            path: ["sugar"],
          });
        }
      })
      .transform((value) => Number(value))
      .or(z.number().int()),
    totalSugar: z
      .string()
      .superRefine((value, ctx) => {
        if (isNaN(Number(value))) {
          ctx.addIssue({
            code: "custom",
            message: "Total Sugar must be a number",
            path: ["totalSugar"],
          });
        }
      })
      .transform((value) => Number(value))
      .or(z.number().int()),
    lactose: z
      .string()
      .superRefine((value, ctx) => {
        if (isNaN(Number(value))) {
          ctx.addIssue({
            code: "custom",
            message: "Lactose must be a number",
            path: ["lactose"],
          });
        }
      })
      .transform((value) => Number(value))
      .or(z.number().int()),
    saturatedFat: z
      .string()
      .superRefine((value, ctx) => {
        if (isNaN(Number(value))) {
          ctx.addIssue({
            code: "custom",
            message: "Saturated Fat must be a number",
            path: ["saturatedFat"],
          });
        }
      })
      .transform((value) => Number(value))
      .or(z.number().int()),
  });

  static sync = z.array(
    this.create.merge(
      z.object({
        userId: z.string(),
        id: z.string(),
        createdAt: z
          .string()
          .transform((value) => new Date(value))
          .or(z.date()),
      })
    )
  );
}
