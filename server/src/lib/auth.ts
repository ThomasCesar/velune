import { prisma } from "./prisma";
import { ApiError } from "./utils";
import { betterAuth } from "better-auth";
import { fromNodeHeaders } from "better-auth/node";
import { User } from "../../generated/prisma/client";
import { NextFunction, Request, Response } from "express";
import { prismaAdapter } from "better-auth/adapters/prisma";
/**
 * Complex type shit
 * Extend Express Request type to include the authenticated user infos
 */
declare module "express-serve-static-core" {
  interface Request {
    user?: Omit<User, 'image'> & { image?: string | null }
  }
}
/**
 * -----------------------------------------
 * Export the better auth instance
 */
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql"
  }),
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: [process.env.CLIENT_URL ?? '']
});
/**
 * -----------------------------------------
 * One middleware to authenticate users
 */
export async function authUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  })
  if (session && session.user) {
    req.user = session.user;
    console.log(`${session?.user.name} - ${session?.user.email} : ${req.ip} -> ${req.method} ${req.originalUrl}`)
  }
  else {
    console.log(`${req.ip} -> ${req.method} ${req.originalUrl}`)
  }
  next();
}
/**
 * ----------------------------------------------
 * One middleware to stop the unauthenticated requests
 */
export async function verifyUser(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!req.user?.id) {
    ApiError(res, 'Unauthenticated');
  }
  else {
    next();
  }
}
