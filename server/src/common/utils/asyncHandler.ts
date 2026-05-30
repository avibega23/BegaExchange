import type { Request, Response, NextFunction } from "express";

type AsyncRequestHandler = (req: Request, res: Response, next : NextFunction) => Promise<Response | void>;

const asyncHandler = (fn : AsyncRequestHandler) => (req: Request, res: Response, next: NextFunction) : void => {
    Promise.resolve(fn(req,res,next)).catch(next);
}

export {asyncHandler}