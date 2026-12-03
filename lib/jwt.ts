import jwt, { SignOptions } from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "default_secret";

export function generateToken(payload: object, expiresIn: string = "1h"): string {
    return jwt.sign(payload, SECRET, {
        expiresIn: expiresIn as SignOptions["expiresIn"],
    });
}

export function verifyToken(token: string) {
    return jwt.verify(token, SECRET);
}
