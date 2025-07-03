import { password } from "bun";
import { z } from "zod";

export default class AuthValidation {
  static login = z.object({
    email: z
      .string()
      .min(1, "Email tidak boleh kosong")
      .email("Format email tidak sesuai"),
    password: z.string().min(1, "Password tidak boleh kosong"),
  });

  static register = z
    .object({
      name: z.string().min(1, "Nama tidak boleh kosong"),
      email: z.string().email("Format email tidak sesuai"),
      password: z.string().min(1, "Password tidak boleh kosong"),
      passwordConfirmation: z
        .string()
        .min(1, "Konfirmasi password tidak boleh kosong"),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.passwordConfirmation) {
        ctx.addIssue({
          code: "custom",
          message: "Password tidak sesuai",
          path: ["PasswordConfirmation"],
        });
      }
    });
}
