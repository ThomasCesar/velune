import { prisma } from "../lib/prisma";
import { Request, Response } from "express";
import { ApiError, ApiSuccess } from "../lib/utils";
/**
 * ----------------------------------------------------------------
 * Get all brands
 */
export const getBrands = async (req: Request, res: Response) => {

  // -> fetch all

  const result = await prisma.brand.findMany();

  // -> return them

  return ApiSuccess(res, result);

}
/**
 * ----------------------------------------------------------------
 * Get one brands
 */
export const getBrand = async (req: Request, res: Response) => {

  // -> fetch inputs

  const brandId = req.params.id;
  if (!brandId || typeof (brandId) !== 'string') {
    return ApiError(res, 'Missing ID.');
  }

  // -> find brand

  const result = await prisma.brand.findUnique({ where: { id: brandId } })

  // -> return it

  return ApiSuccess(res, result)

}
/**
 * ----------------------------------------------------------------
 * create a brand
 */
export const createBrand = async (req: Request, res: Response) => {

  // -> create one directly from body

  const newObject = await prisma.brand.create({ data: req.body });

  // -> return it full

  return ApiSuccess(res, newObject);
}
/**
 * ----------------------------------------------------------------
 * delete a brand
 */
export const deleteBrand = async (req: Request, res: Response) => {

  // -> fetch inputs

  const brandId = req.params.id;
  if (!brandId || typeof (brandId) !== 'string') {
    return ApiError(res, 'Missing ID.');
  }

  // -> delete

  await prisma.brand.delete({ where: { id: brandId } })

  // -> return 

  return ApiSuccess(res, true);
}