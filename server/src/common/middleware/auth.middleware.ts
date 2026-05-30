import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import logger from "../../config/logger";
import { verifyAccessToken } from "../utils/JWTHelpter";


export const authMiddleware = (req:Request,res:Response,next: NextFunction) => {
    try {
        const auth = req.headers.authorization;

        if(!auth?.startsWith("Bearer "))
        {
            throw new ApiError(401,"Missing Access Token");
        }

        const token = auth.slice(7);

        const payload = verifyAccessToken(token);

        req.user = payload;
        next();
    } catch (error) {
        logger.error("Error while authenticating user",error);
        next(error);
    }
}