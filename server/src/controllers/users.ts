import { ApiSuccess } from "../lib/utils";
import { Request, Response } from "express";
/**
 * --------------------------------------------------------------
 * See connected user info
 */
export const getCurrentUser = async (req: Request, res: Response) => {
  return ApiSuccess(res, req.user || {});
}