import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../../generated/prisma/client";
/**
 * ------------------------------------------------------------
 * Instanciate unique Prisma object for all the stuff 
 */
const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
/**
 * --------------------------------------------------------
 * Try to extract acceptable explicit message from all types of 
 * prisma errors ( to be continued )
 * https://www.prisma.io/docs/orm/v6/reference/error-reference
 */
const extractPrismaError = (e: unknown) => {
  if (
    e instanceof Prisma.PrismaClientKnownRequestError
    || e instanceof Prisma.PrismaClientInitializationError
    || e instanceof Prisma.PrismaClientRustPanicError
    || e instanceof Prisma.PrismaClientUnknownRequestError
    || e instanceof Prisma.PrismaClientValidationError
  ) {
    return 'Error: ' + e.message;
  }
  return 'Unknown error.';
}

export { prisma, extractPrismaError };