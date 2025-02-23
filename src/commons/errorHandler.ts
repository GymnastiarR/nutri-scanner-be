import type {
    ErrorRequestHandler,
    NextFunction,
    Request,
    Response,
} from "express";

export const errorHandler = (
    err: ErrnoException,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    res.status(500).json({ message: err.message });
};
