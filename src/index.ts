import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import router from "./routes";
import cors from "cors";
import { ZodError } from "zod";
import { JsonWebTokenError } from "jsonwebtoken";
import CustomError from "./commons/CustomError";
import { Logger } from "./services/Logger";
import fs, { statSync } from "fs";
import path from "path";

const app = express();
app.use(cors());

app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello World" });
});

app.use(router);

app.get("/test/onnx/nano/best.onnx", (req, res) => {
  const filePath = path.resolve("./src/best.onnx");
  const stat = statSync(filePath);
  res.sendFile(filePath, {
    headers: {
      "Content-Length": stat.size.toLocaleString(),
      "Content-Type": "application/octet-stream",
      "Content-Disposition": 'attachment; filename="best.onnx"',
    },
  });
});

app.use(
  express.static("public", {
    setHeaders: (res, filePath) => {
      const stat = fs.statSync(filePath);
      res.setHeader("Content-Length", stat.size);
      res.setHeader("Content-Type", "application/octet-stream");
    },
  })
);

app.use(
  (err: ErrnoException, req: Request, res: Response, next: NextFunction) => {
    console.log(err);
    if (err instanceof ZodError) {
      res.status(400).json({
        code: "validation_error",
        message: "Input Error",
        issues: err.issues,
      });
    } else if (err instanceof CustomError) {
      Logger.logUnknownError(err.message);
      res.status(err.statusCode).json({
        code: err.data.code,
        message: err.data.message,
      });
    } else if (err instanceof JsonWebTokenError) {
      res.status(401).json({
        code: err.name,
        message: err.message,
      });
    } else {
      Logger.logUnknownError(err.message);
      res.status(500).json({
        code: "internal_server_error",
        message: "Internal Server Error",
      });
    }
  }
);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
