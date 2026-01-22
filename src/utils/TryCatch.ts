import { NextFunction, Request, RequestHandler, Response } from "express";
import errorHandler from "./ErrorHandler.js";

export const TryCatch = (controller: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler => async (req, res, next)=> {
    try {
        await controller(req, res, next);
    } catch (error: Object | any) {
        if(error instanceof errorHandler){
            return res.status(error.statusCode).json({
                message: error.message
            });
        }
        return res.status(500).json({
            message: error?.message
        });
    }
}