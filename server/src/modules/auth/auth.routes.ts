import { Router } from "express";
import { validateBody } from "../../common/validators/validate";
import { forgotPasswordSchema, loginSchema, refreshTokenSchema, registerSchema, resetPasswordSchema,verifyEmailVerifySchema, logoutSchema, changePasswordSchema } from "./auth.validator";
import {registerHandler,loginHandler, refreshTokenHandler, forgotPasswordHandler, resetPasswordHandler, createEmailVerificationRequestHandler, verifyEmailVerificationRequestHandler, logoutHandler, changePasswordHandler, logoutAllHandler, getMeHandler} from "./auth.controller";
import { authMiddleware } from "../../common/middleware/auth.middleware";

const router = Router();

router.route("/signup")
.post(validateBody(registerSchema),registerHandler);
router.route("/login")
.post(validateBody(loginSchema),loginHandler)
router.route("/logout")
.post(validateBody(logoutSchema),logoutHandler)
router.route("/change-password")
.post(authMiddleware,validateBody(changePasswordSchema),changePasswordHandler)
router.route("/refresh-token")
.post(validateBody(refreshTokenSchema),refreshTokenHandler)
router.route("/forgot-password")
.post(validateBody(forgotPasswordSchema),forgotPasswordHandler)
router.route("/reset-password")
.post(validateBody(resetPasswordSchema),resetPasswordHandler)
router.route("/create-email-verify")
.post(authMiddleware,createEmailVerificationRequestHandler)
router.route("/verify-email-verify")
.post(validateBody(verifyEmailVerifySchema),verifyEmailVerificationRequestHandler)
router.route("/logout-all")
.post(authMiddleware,logoutAllHandler)
router.route("/me")
.get(authMiddleware,getMeHandler)

export default router;