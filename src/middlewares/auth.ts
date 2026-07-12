import jwt, { JwtPayload } from "jsonwebtoken";
import { catchAsync } from "../utils/catch-async";
import { Role } from "../../generated/prisma/client";
import config from "../config";

declare global {
  namespace Express {
    interface Request {
      user?:
        | {
            id: string;
            name: string;
            email: string;
            role: Role;
          }
        | JwtPayload;
    }
  }
}

const auth = (...roles: Role[]) =>
  catchAsync(async (req, res, next) => {
    const token = req.cookies.accessToken
      ? req.cookies.accessToken
      : req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : req.headers.authorization;

    try {
      const decoded = jwt.verify(
        token as string,
        config.jwt_access_secret as string,
      ) as JwtPayload;

      if (!roles.includes(decoded.role)) {
        return res.status(403).json({
          success: false,
          message: "Forbidden - Unauthorized access",
        });
      }

      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - Invalid token",
      });
    }
  });

export default auth;
