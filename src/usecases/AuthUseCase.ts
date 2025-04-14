import { ZodError, type ZodIssue } from "zod";
import { UserModel } from "../models/UserModel";
import type { UserRepository } from "../repositories/UserRepository";
import type { TokenManagerService } from "../services/TokenManagerService";
import CustomError from "../commons/CustomError";

export class AuthUseCase {
  constructor(
    private userRepository: UserRepository,
    private tokenManageService: TokenManagerService
  ) {}

  async login(email: string, password: string): Promise<string> {
    const user = await this.userRepository.getUserByEmail(email);

    if (!user)
      throw new CustomError(400, {
        code: "invalid_credentials",
        message: "Invalid credentials",
      });

    const passwordValid = Bun.password.verifySync(password, user.password);

    if (!passwordValid)
      throw new CustomError(400, {
        code: "invalid_credentials",
        message: "Invalid credentials",
      });

    const accessToken = this.tokenManageService.generateAccessToken({
      id: user.id,
      email: user.email,
    });

    return accessToken;
  }

  async register(name: string, email: string, password: string): Promise<void> {
    const hashedPassword = await Bun.password.hash(password);

    const isUserExist = await this.userRepository.getUserByEmail(email);

    const zodErrors: ZodIssue[] = [];

    if (isUserExist) {
      zodErrors.push({
        code: "custom",
        message: "Email already taken",
        path: ["email"],
      });
    }

    if (zodErrors.length > 0) {
      throw new ZodError(zodErrors);
    }

    const user = UserModel.create(name, email, hashedPassword);
    await this.userRepository.insert(user);
  }
}
