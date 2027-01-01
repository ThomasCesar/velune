import { prisma } from "../lib/prisma";
import { Request, Response } from "express";
import { ApiError, ApiSuccess } from "../lib/utils";
/**
 * ---------------------------------------------------------
 * Save a new profile
 */
export const setUserProfile = async (req: Request, res: Response) => {


  // -> Verify user id

  if (!req.user?.id) {
    return ApiError(res, 'Error again !!!');
  }

  // -> first, fetch the user'q exisitng profile if is exists

  const userProfile = await prisma.profile.findUnique({ where: { userId: req.user.id } });

  // -> get the name of the uploaded file if is has been sent

  const fileUploadedName = req.file?.filename;

  // -> set up the payload

  var payload = JSON.parse(req.body.payload);
  if (fileUploadedName) {
    payload.image = fileUploadedName;
  }

  // -> update existing profile

  if (userProfile) {
    await prisma.profile.update({ data: payload, where: { id: userProfile.id } })
  }

  // -> or save a new one

  else {
    payload.userId = req.user?.id;
    await prisma.profile.create({ data: payload })
  }

  // -> re-fetch it full

  const userProfileUpdated = await prisma.profile.findUnique({ where: { userId: req.user.id } });
  if (!userProfileUpdated) {
    return ApiError(res, 'Error... WTF');
  }

  // -> return

  return ApiSuccess(res, userProfileUpdated)

}
/**
 * ---------------------------------------------------------
 * Get the curent user profile info
 */
export const getUserProfile = async (req: Request, res: Response) => {

  // -> On récupère la colorimétrie de l'utilisateur actuel, si elle existe

  const userProfile = await prisma.profile.findFirst({ where: { userId: req.user?.id } })

  // -> Vérification

  if (!userProfile) {
    return ApiError(res, 'No profile saved.');
  }

  // -> On la renvoie

  return ApiSuccess(res, userProfile)
}
/**
 * ----------------------------------------------------
 * fdsdf
 */
export const deleteUserData = async (req: Request, res: Response) => {

  // verify user

  if (!req.user?.id) {
    return ApiError(res, 'Error again !!!');
  }

  // delete user outfits

  await prisma.outfit.deleteMany({ where: { userId: req.user.id } });

  // deleteuser items

  await prisma.item.deleteMany({ where: { userId: req.user.id } });

  // delete user profile

  await prisma.profile.deleteMany({ where: { userId: req.user.id } });

  // done

  return ApiSuccess(res, "All done.")

}