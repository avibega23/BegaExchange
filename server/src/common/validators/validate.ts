import type { NextFunction, Request, Response } from "express";
import z from "zod";
import { ApiError } from "../utils/ApiError";


export const validateBody = 
    (schema : z.ZodType) => (req : Request,_res : Response,next : NextFunction) => {

        const {data,error,success} = schema.safeParse(req.body);

        if (!success) {

            let errors = "";

            error.issues.map(err => {
                errors += err.message;
            })

            throw new ApiError(400,errors);
            
        }


        req.body = data;

        next();

    }
export const validateParams = 
    (schema : z.ZodType) => (req : Request,_res : Response,next : NextFunction) => {

        const {error,success} = schema.safeParse(req.params);

        if (!success) {
             let errors = "";

            error.issues.map(err => {
                errors += err.message;
                errors += "\n";
            })

            throw new ApiError(400,errors);
        }



        next();

    }
export const validateQuery = 
    (schema : z.ZodType) => (req : Request,_res : Response,next : NextFunction) => {

        const {error,success} = schema.safeParse(req.query);

        if (!success) {
             let errors = "";

            error.issues.map(err => {
                errors += err.message;
            })

            throw new ApiError(400,errors);
        }


       

        next();

    }