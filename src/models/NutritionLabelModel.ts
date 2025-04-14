// id: varchar({ length: 256 }).primaryKey().$defaultFn(uuidv4),

// userId: varchar({ length: 256 })
//   .notNull()
//   .references(() => usersTable.id),

// sugar: int().notNull(),
// saturatedFat: int().notNull(),
// totalSugar: int().notNull(),
// servingSize: int().notNull(),
// lactose: int().notNull(),

// createdAt: timestamp().notNull().defaultNow(),

export class NutritionLabelModel {
  id?: string;
  userId: string;
  sugar: number;
  saturatedFat: number;
  totalSugar: number;
  servingSize: number;
  lactose: number;

  createdAt?: Date;

  constructor(
    userId: string,
    sugar: number,
    saturatedFat: number,
    totalSugar: number,
    servingSize: number,
    lactose: number,
    id?: string,
    createdAt?: Date
  ) {
    this.id = id;
    this.userId = userId;
    this.sugar = sugar;
    this.saturatedFat = saturatedFat;
    this.totalSugar = totalSugar;
    this.servingSize = servingSize;
    this.lactose = lactose;
    this.createdAt = createdAt;
  }

  static create(
    userId: string,
    sugar: number,
    saturatedFat: number,
    totalSugar: number,
    servingSize: number,
    lactose: number
  ) {
    return new NutritionLabelModel(
      userId,
      sugar,
      saturatedFat,
      totalSugar,
      servingSize,
      lactose
    );
  }
}
