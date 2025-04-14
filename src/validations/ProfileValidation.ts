import { z } from "zod";

export default class ProfileValidation {
  static update = z.object({
    name: z.string(),
  });
}
