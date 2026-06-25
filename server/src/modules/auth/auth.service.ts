import type { RegisterType, LoginType, LogoutType, RefreshTokenType, ForgotPasswordType, ResetPasswordType, ChangePasswordType, EmailVerifyType } from "./auth.validator";
import { prisma } from "../../../prisma/prisma"
import { ApiError } from "../../common/utils/ApiError";
import { hashToken, signAccessToken, signPasswordHash, signRefreshToken, signResetToken, verifyAccessToken, verifyPasswordHash, verifyRefreshToken, verifyResetToken } from "../../common/utils/JWTHelpter";
import { sendEmailUsingResend } from "./auth.resend";

export class AuthService {

    static async registerUser(input: RegisterType) {
        const { email, password } = input;

        const oldUser = await prisma.user.findUnique({ where: { email } });

        if (oldUser) {
            throw new ApiError(400, "User Already Exist with this email");
        }

        const passwordHash = await signPasswordHash(password);

        await prisma.user.create({
            data: {
                email,
                password: passwordHash,
            }
        })
    }

    static async loginUser(input: LoginType) {
        const { email, password } = input;

        const user = await prisma.user.findUnique({ where: { email } })

        if (!user) {
            throw new ApiError(400, "User doesn't exist with given email");
        }

        const ok = await verifyPasswordHash(password, user.password);

        if (!ok) {
            throw new ApiError(400, "Password is Wrong");
        }

        const accessToken = signAccessToken({ id: user.id });
        const refreshToken = signRefreshToken({ id: user.id });

        await prisma.refreshToken.create({
            data: {
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                token: hashToken(refreshToken),
                userId: user.id
            }
        })
        const payloadUser = {
            id: user.id,
            email: user.email,
            isEmailVerified: user.isEmailVerified
        }
        return {
            user: payloadUser,
            accessToken,
            refreshToken
        }
    }

    static async logoutUser(input: LogoutType) {
        const { refreshToken } = input;

        const payload = verifyRefreshToken(refreshToken);

        if (!payload) {
            throw new ApiError(400, "Already Logged Out");
        }

        const hashedToken = hashToken(refreshToken);

        await prisma.refreshToken.deleteMany({
            where: {
                token: hashedToken
            }
        })
    }

    static async refreshToken(input: RefreshTokenType) {
        const { refreshToken } = input;

        const payload = verifyRefreshToken(refreshToken);

        if (!payload) {
            throw new ApiError(400, "Invalid Refresh Token");
        }

        const hashedToken = hashToken(refreshToken);

        const token = await prisma.refreshToken.findUnique({
            where: {
                token: hashedToken
            }
        })

        if (!token) {
            throw new ApiError(400, "Invalid Refresh Token");
        }

        if (token?.expiresAt.getTime() < Date.now()) {
            throw new ApiError(400, "Invalid or Expired Refresh Token");
        }

        const user = await prisma.user.findUnique({
            where: {
                id: payload.id
            }
        })

        if (!user) {
            throw new ApiError(400, "Invalid Refresh Token");
        }

        const accessToken = signAccessToken({ id: user.id });
        const newRefreshToken = signRefreshToken({ id: user.id });

        await prisma.refreshToken.deleteMany({
            where: {
                token: hashedToken
            }
        })

        await prisma.refreshToken.create({
            data: {
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                token: hashToken(newRefreshToken),
                userId: user.id
            }
        })

        const payloadUser = {
            id: user.id,
            email: user.email,
            isEmailVerified: user.isEmailVerified
        }

        return {
            user: payloadUser,
            accessToken,
            refreshToken: newRefreshToken
        }
    }

    static async forgotPassowrd(input: ForgotPasswordType) {
        const { email } = input;

        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            throw new ApiError(400, "User don't exist");
        }

        const token = signResetToken({ userId: user.id, resetRequestId: crypto.randomUUID() });

        await prisma.passwordResetRequest.create({
            data: {
                tokenHash: hashToken(token),
                expiresAt: new Date(Date.now() + 15 * 60 * 1000),
                userId: user.id
            }
        })

        await sendEmailUsingResend(email, "ResetPass", token);
    }

    static async resetPassword(input: ResetPasswordType) {
        const { resetToken, newPassword } = input;

        const payload = verifyResetToken(resetToken);
        if (!payload) {
            throw new ApiError(400, "Invalid or Expired Reset Token");
        }


        const tokenHash = hashToken(resetToken);

        const resetRequest = await prisma.passwordResetRequest.findUnique({
            where: {
                tokenHash
            }
        })

        if (!resetRequest) {
            throw new ApiError(400, "Invalid or Expired Reset Token");
        }

        if (resetRequest.expiresAt.getTime() < Date.now()) {
            throw new ApiError(400, "Invalid or Expired Reset Token");
        }

        const passwordHash = await signPasswordHash(newPassword);

        await prisma.user.update({
            where: {
                id: payload.userId
            },
            data: {
                password: passwordHash
            }
        })

        await prisma.passwordResetRequest.deleteMany({
            where: {
                userId: payload.userId
            }
        })
    }

    static async changePassword(userId: number, input: ChangePasswordType) {
        const { currentPassword, newPassword } = input;

        const user = await prisma.user.findUnique({ where: { id: userId } });

        if (!user) {
            throw new ApiError(404, "User Not Found");
        }

        const isMatch = await verifyPasswordHash(currentPassword, user.password)

        if (!isMatch) {
            throw new ApiError(401, "Wrong Password");
        }

        await prisma.user.update({
            where: {
                id: user.id
            },
            data: {
                password: await signPasswordHash(newPassword)
            }
        })

        await prisma.refreshToken.deleteMany({
            where: {
                userId: user.id
            }
        })
    }

    static async createEmailVerificationRequest(userId: number) {

        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            }
        })

        if (!user) {
            throw new ApiError(404, "User not Found");
        }

        if (user.isEmailVerified) {
            throw new ApiError(400, "User Already Verified");
        }
        const token = signResetToken({ userId: user.id, resetRequestId: crypto.randomUUID() });

        await prisma.emailVerification.create({
            data: {
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                userId: user.id,
                tokenHash: hashToken(token)
            }
        })

        await sendEmailUsingResend(user.email, "VerifyEmail", token)
    }

    static async verifyEmailVerificationRequest(input: EmailVerifyType) {
        const { token } = input;

        const payload = verifyResetToken(token);

        if (!payload) {
            throw new ApiError(401, "Verification Not Valid");
        }

        const hashedToken = hashToken(token);

        const data = await prisma.emailVerification.findUnique({
            where: {
                tokenHash: hashedToken,
            }
        })

        if (!data) {
            throw new ApiError(401, "Verification Not Valid");
        }

        if (data?.expiresAt.getTime() < Date.now()) {
            throw new ApiError(401, "Verification Expired");
        }

        await prisma.user.update({
            where: {
                id: payload.userId
            },
            data: {
                isEmailVerified: true
            }
        })

        await prisma.emailVerification.deleteMany({
            where: {
                userId: payload.userId
            }
        })

    }

    static async logoutAll(userId: number) {
        await prisma.refreshToken.deleteMany({
            where: {
                userId
            }
        })
    }

    static async getMe(userId: number) {
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                id: true,
                email: true,
                isEmailVerified: true,
                createdAt: true,
                updatedAt: true
            }
        })

        if (!user) {
            throw new ApiError(404, "User Not Found");
        }

        return user;
    }
}

