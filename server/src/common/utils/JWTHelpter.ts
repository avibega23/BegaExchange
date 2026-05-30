import jwt from "jsonwebtoken";
import type { tokenPayload } from "../../types/jwt.types";
import { createHash } from "crypto";

export function signAccessToken(payload : tokenPayload)
{
    return jwt.sign(payload,process.env.JWT_SECRET!,{
        expiresIn: "15d"
    })
}

export function signRefreshToken(payload : tokenPayload)
{
    return jwt.sign(payload,process.env.JWT_SECRET!,{
        expiresIn:"30d"
    })
}

export function signResetToken(payload : {userId : number, resetRequestId: string})
{
    return jwt.sign(payload,process.env.JWT_SECRET!,{
        expiresIn:"15m"
    })
}

export function verifyAccessToken(token : string)
{
    return jwt.verify(token,process.env.JWT_SECRET!) as tokenPayload;
}

export function verifyRefreshToken(token : string)
{
    return jwt.verify(token,process.env.JWT_SECRET!) as tokenPayload;
}

export function verifyResetToken(token : string)
{
    return jwt.verify(token,process.env.JWT_SECRET!) as {userId : number, resetRequestId : string}
}

export function hashToken(token : string)
{
    return createHash("sha256").update(token).digest("hex")
}