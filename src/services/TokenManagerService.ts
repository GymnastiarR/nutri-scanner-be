import { sign, verify } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

type TPayload = {
  id: string;
  email: string;
};

export class TokenManagerService {
  private ACCESS_TOKEN_SECRET =
    process.env.ACCESS_TOKEN_SECRET || "access_token_secret";

  generateAccessToken(payload: TPayload): string {
    const token = sign(payload, this.ACCESS_TOKEN_SECRET, { expiresIn: "1h" });

    return token;
  }

  generateRefreshToken(payload: TPayload): string {
    const token = sign(payload, "refresh_token_secret", { expiresIn: "7d" });

    return token;
  }

  //   verifyAccessToken(token: string): TPayload {
  //     const result = verify(token, "access_token_secret");
  //     // const payload = token as TPayload;

  //     return payload;
  //   }
}
