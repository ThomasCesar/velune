// all the utility functions

import { Response } from "express"

/**
 * -----------------------------------------
 * Unify success response
 */
export function ApiSuccess(res: Response, data: any) {
  return res.status(200).json(data);
}
/**
 * ----------------------------------------
 * Unify Api error responses
 */
export function ApiError(res: Response, error: any) {
  return res.status(400).json({ error });
}