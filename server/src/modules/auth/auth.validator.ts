import z from "zod";

const emailSchema = z.string().email();
const passwordSchema = z.string().min(8).max(100);

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
export type RegisterType = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
export type LoginType = z.infer<typeof loginSchema>;

export const refreshTokenSchema = z.object({
  refreshToken: z.string(),
});
export type RefreshTokenType = z.infer<typeof refreshTokenSchema>;

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});
export type ForgotPasswordType = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  resetToken: z.string(),
  newPassword: passwordSchema,
});
export type ResetPasswordType = z.infer<typeof resetPasswordSchema>;

export const verifyResetTokenSchema = z.object({
  resetToken: z.string(),
});
export type VerifyResetTokenType = z.infer<typeof verifyResetTokenSchema>;

export const changePasswordSchema = z.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
});
export type ChangePasswordType = z.infer<typeof changePasswordSchema>;

export const logoutSchema = z.object({
  refreshToken: z.string(),
});
export type LogoutType = z.infer<typeof logoutSchema>;

export const createEmailVerifySchema = z.object({

})
export type CreateVerifyEmailType = z.infer<typeof createEmailVerifySchema>
export const verifyEmailVerifySchema = z.object({
  token: z.string(),
})
export type EmailVerifyType = z.infer<typeof verifyEmailVerifySchema>

