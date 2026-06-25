import type { NextFunction, Request, Response } from "express";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AuthService } from "./auth.service";
import { ApiResponse } from "../../common/utils/ApiResponse";

export const registerHandler = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    try {
        await AuthService.registerUser(req.body);

        res.status(200)
            .json(new ApiResponse(201, 'New User Created Successfully'));
    } catch (error) {
        next(error);
    }
})

export const loginHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await AuthService.loginUser(req.body);
            res.status(200).json(new ApiResponse(200, 'User logged in successfully', result));
        } catch (error) {
            next(error);
        }
    }
)

export const logoutHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.logoutUser(
                req.body
            )
            res.status(200).json(new ApiResponse(200, "User logged out successfully"));
        } catch (error) {
            next(error)
        }
    }
)

export const changePasswordHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.changePassword(req.user!.id, req.body);
            res.status(200)
                .json(
                    new ApiResponse(200, "Password Changed Successfully")
                )
        } catch (error) {

        }
    }
)

export const refreshTokenHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await AuthService.refreshToken(
                req.body
            )
            res.status(200).json(new ApiResponse(200, "Refresh Tokens Generated", result));
        }
        catch (error) {
            next(error)
        }
    }
)

export const forgotPasswordHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.forgotPassowrd(req.body);
            res.status(200).json(
                new ApiResponse(200, "Please Check You Email To Reset Password")
            )
        } catch (error) {
            next(error)
        }
    }
)

export const resetPasswordHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.resetPassword(req.body);
            res.status(200).json(
                new ApiResponse(200, "Password Reset Successful, Please Login With New Password")
            );
        } catch (error) {
            next(error)
        }
    }
)

export const createEmailVerificationRequestHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.createEmailVerificationRequest(req.user!.id);
            res.status(200).json(
                new ApiResponse(200, "Please Check Your Email To Verify Email")
            );
        } catch (error) {
            next(error)
        }
    }
)

export const verifyEmailVerificationRequestHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.verifyEmailVerificationRequest(req.body);
            res.status(200).json(
                new ApiResponse(200, "Email Verified")
            )
        } catch (error) {
            next(error)
        }
    }
)

export const logoutAllHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await AuthService.logoutAll(req.user!.id);
            res.status(200).json(
                new ApiResponse(200, "Logged Out From All Devices")
            )
        } catch (error) {
            next(error)
        }
    }
)

export const getMeHandler = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await AuthService.getMe(req.user!.id);
            res.status(200).json(
                new ApiResponse(200, "User Fetched Successfully", user)
            )
        } catch (error) {
            next(error)
        }
    }
)

