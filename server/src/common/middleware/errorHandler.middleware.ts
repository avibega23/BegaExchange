import type { NextFunction, Request, Response } from "express";
import logger from "../../config/logger";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    logger.error(err);
    const errorCode = err.statusCode || err.status || 500;

    if (errorCode >= 400 && errorCode < 500) {
        return res.status(errorCode).json({
            success: false,
            message: err.message
        })
    }
    else if (err?.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Already exists",
            details: err.keyValue,
        });
    }
    else if (errorCode >= 500) {
        return res.status(errorCode).json({
            success: false,
            message: "Internal Server Error " + err.message
        })
    }
    if (err?.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: Object.values(err.errors).map((e: any) => e.message),
        });
    }
}