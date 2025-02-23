import type { NextFunction, Request, Response } from "express";
import { db } from "../db";
import ScanLabelValidation from "../validations/ScanLabelValidation";
import axios from "axios";
import { foodLabelsTable } from "../models/foodLabel";

export default class ScanLabel {
    static target =
        "https://gymnastiarramadhan.us-east-1.aws.modelbit.com/v1/scanner_v01/latest";
    static async Scan(req: Request, res: Response, next: NextFunction) {
        try {
            const { image } = ScanLabelValidation.scan.parse(req.body);

            const result = await axios.post(ScanLabel.target, { data: image });

            res.status(200).json({
                data: result.data,
            });
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.user?.id;

            if (!id) {
                throw new Error("User id not found");
            }

            const {
                sugar,
                totalSugar,
                servingSize,
                lactose,
                saturatedFat,
                grade,
            } = ScanLabelValidation.create.parse(req.body);

            await db.insert(foodLabelsTable).values({
                userId: id,
                sugar,
                totalSugar,
                servingSize,
                lactose,
                saturatedFat,
                grade,
            });

            res.status(201).json({
                message: "Food label created",
            });
        } catch (error) {
            next(error);
        }
    }

    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.user?.id;

            if (!id) {
                throw new Error("User id not found");
            }

            const history = await db.query.foodLabelsTable.findMany({
                where: (foodLabel, { eq }) => eq(foodLabel.userId, id),
            });

            if (!history) {
                throw new Error("History not found");
            }

            for (let i = 0; i < 100000; i++) {
                console.log(i);
            }

            res.status(200).json({
                data: history,
            });
        } catch (error) {
            next(error);
        }
    }
}
