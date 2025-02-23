import { password } from "bun";
import { z } from "zod";

export default class AuthValidation {
    static login = z.object({
        email: z.string().email(),
        password: z.string().min(6),
    });

    static register = z
        .object({
            name: z.string().min(3),
            email: z.string().email(),
            age: z.number().int().positive(),
            password: z.string().min(6),
            passwordConfirmation: z.string().min(6),
        })
        .superRefine((data, ctx) => {
            if (data.password !== data.passwordConfirmation) {
                ctx.addIssue({
                    code: "custom",
                    message: "Password confirmation does not match",
                    path: ["PasswordConfirmation"],
                });
            }
        });
}
