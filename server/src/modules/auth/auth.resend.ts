import { Resend } from "resend";
import { ApiError } from "../../common/utils/ApiError";

const resend = new Resend(process.env.RESEND_API_KEY as string);

type EmailVariant = "ResetPass" | "VerifyEmail";

export const sendEmailUsingResend = async (email: string, variant: EmailVariant,token:string) => {
  try {
    await resend.emails.send({
      from: "BegaExchange <begaexchange@gmail.com>",
      to: email,
      subject: (() => {
        if (variant === "ResetPass") return "Reset Password Link - BegaExchange"
        return "Verify Password Link";
      })(),
      html: variant === "ResetPass" ? resetPasswordEmailTemplate(`${process.env.VERIFY_RESET_REQUEST_URL}?token=${token}`) : verifyEmailTemplate(`${process.env.VERIFY_EMAIL_REQUEST_URL}/${token}`)
    })
  } catch (error) {
    throw new ApiError(500, "Failed to send email. Please try again later.");
  }
}

const resetPasswordEmailTemplate = (resetLink: string) => {
  return `
  <div style="font-family: Arial, sans-serif; background-color: #f4f4f7; padding: 20px;">
    <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 8px; padding: 30px; text-align: center;">

      <h2 style="color: #333;">Reset Your Password</h2>

      <p style="font-size: 16px; color: #555; line-height: 1.6;">
        We received a request to reset your password.
      </p>

      <p style="font-size: 16px; color: #555; line-height: 1.6;">
        Click the button below to create a new password. This link will expire in 15 minutes.
      </p>

      <div style="margin: 30px 0;">
        <a
          href="${resetLink}"
          style="
            display: inline-block;
            background-color: #2563eb;
            color: #ffffff;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 6px;
            font-size: 16px;
            font-weight: bold;
          "
        >
          Reset Password
        </a>
      </div>

      <p style="font-size: 14px; color: #666; line-height: 1.5;">
        If the button doesn't work, copy and paste the following URL into your browser:
      </p>

      <p style="
        word-break: break-all;
        font-size: 13px;
        color: #2563eb;
        background: #f8fafc;
        padding: 10px;
        border-radius: 4px;
      ">
        ${resetLink}
      </p>

      <p style="font-size: 14px; color: #999; margin-top: 25px;">
        If you did not request a password reset, you can safely ignore this email.
      </p>

    </div>
  </div>
  `;
};

export const verifyEmailTemplate = (verificationLink: string) => {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #f4f4f7; padding: 20px;">
      <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 8px; padding: 30px; text-align: center;">
  
        <h2 style="color: #333;">Verify Your Email Address</h2>
  
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Thank you for registering with BegaExchange! Please verify your email address to complete your registration.
        </p>
  
        <div style="margin: 30px 0;">
          <a
            href="${verificationLink}"
            style="
              display: inline-block;
              background-color: #2563eb;
              color: #ffffff;
              text-decoration: none;
              padding: 14px 28px;
              border-radius: 6px;
              font-size: 16px;
              font-weight: bold;
            "
          >
            Verify Email
          </a>
        </div>
  
        <p style="font-size: 14px; color: #666; line-height: 1.5;">
          If the button doesn't work, copy and paste the following URL into your browser:
        </p>
  
        <p style="
          word-break: break-all;
          font-size: 13px;
          color: #2563eb;
          background: #f8fafc;
          padding: 10px;
          border-radius: 4px;
        ">
          ${verificationLink}
        </p>
  
        <p style="font-size: 14px; color: #999; margin-top: 25px;">
          If you did not create an account, you can safely ignore this email.
        </p >
  
      </div>
    </div>
    `;
};
