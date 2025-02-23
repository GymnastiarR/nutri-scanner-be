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

const app = express();
app.use(cors());

app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));

app.get("/", (req, res) => {
    res.status(200).json({ message: "Hello World" });
});

app.use(router);
app.use(
    (err: ErrnoException, req: Request, res: Response, next: NextFunction) => {
        console.error(err);
        if (err instanceof ZodError) {
            res.status(400).json({
                code: "validation_error",
                message: err.message,
                issues: err.issues,
            });
        } else if (err instanceof CustomError) {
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
