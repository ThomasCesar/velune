import { Request, Response } from "express";
import { fetchItems } from "../models/items";
import { ApiError, ApiSuccess } from "../lib/utils";
import { extractPrismaError, prisma } from "../lib/prisma";
import { createExampleOutfits, generateOutfitPicture } from "../models/outfits";
/**
 * -------------------------------------------------------------------
 * Get all the outfits belonging to the current user
 */
export const getUserOutfits = async (req: Request, res: Response) => {

  // -> get all outfits linked to connected user

  const outfits = await prisma.outfit.findMany({ where: { userId: req.user?.id }, include: { items: true } })

  // return them

  return ApiSuccess(res, outfits);

}
/**
 * -------------------------------------------------------------------
 * Delete one outfit belonging to the current user by its id
 */
export const deleteUserOutfit = async (req: Request, res: Response) => {

  // -> fetch / verify input

  var outfitId = req.params.id;
  if (!outfitId || typeof (outfitId) !== 'string') {
    return ApiError(res, 'Missing ID.');
  }

  // -> delete

  await prisma.outfit.delete({ where: { id: outfitId, userId: req.user?.id } });

  // -> return

  return ApiSuccess(res, "Outfit deleted.");
}
/**
 * -------------------------------------------------------------------
 * Save a new outfit from POST data, link it to current user
 */
export const createUserOutfit = async (req: Request, res: Response) => {

  // -> verify some stuff 

  let payload = JSON.parse(req.body.payload);
  if (!payload?.itemsIds || !payload.itemsIds.length) {
    return ApiError(res, "Missing items.");
  }

  // -> get the name of the uploaded file 

  if (req.file?.filename) {
    payload.image = req.file.filename;
  }
  else if (!payload.image || payload.image === 'undefined') {
    return ApiError(res, 'Error, no file or image.');
  }

  // -> define the connections with all the items 

  payload.items = {
    connect: payload.itemsIds.map((itemId: string) => { return { id: itemId } })
  }
  delete payload.itemsIds;

  // -> save the outfit

  payload.userId = req.user?.id;
  var outfitCreated;
  try {
    outfitCreated = await prisma.outfit.create({ data: payload });
  } catch (error) {
    console.error(error);
    return ApiError(res, 'error : ' + extractPrismaError(error));
  }

  // -> re-fetch it with it's items

  const outfitCreatedWithItems = await prisma.outfit.findUnique({ where: { id: outfitCreated.id }, include: { items: true } })
  if (!outfitCreatedWithItems) {
    return ApiError(res, 'Error Fetching outfit.');
  }

  // -> return the outfit just created, as is

  return ApiSuccess(res, outfitCreatedWithItems);
}
/**
 * ----------------------------------------------------------------------
 * Générer une image d'outgilt à partir d'items sélectionnés
 */
export const generateOutfitPictureForUser = async (req: Request, res: Response) => {

  // -> verif inputs

  const itemsIds = req.query.itemsIds as string;
  const itemsIdsArray = itemsIds.split(',');
  const userId = req.user?.id;
  if (!userId || !itemsIdsArray || !itemsIdsArray.length) {
    return ApiError(res, "What.");
  }

  // find the profile picture

  const profile = await prisma.profile.findUnique({ where: { userId: userId } })
  if (!profile || !profile.image) {
    return ApiError(res, "You don't have a profile picture dude.");
  }

  // --> Fetching thez items and verifying stuff

  const items = await fetchItems({ ids: itemsIdsArray });
  if (!items || items.length !== itemsIdsArray.length) {
    return ApiError(res, "Error with the items. ");
  } else if (items.length > 6) {
    return ApiError(res, "too many items. ");
  }

  // -> generate the image and save it

  const outfitImageFileName = await generateOutfitPicture(profile.image, items.map(i => i.image));
  if (!outfitImageFileName) {
    return ApiError(res, "Nope....");
  }
  // const outfitImageFileName = 'openai-1796494268867.png';

  // -> return the image to the app

  return ApiSuccess(res, outfitImageFileName);

}
/**
 * ----------------------------------------------------------------------
 * Create the default Outfits for the current user
 */
export const createExampleOutfitsForUser = async (req: Request, res: Response) => {

  // -> Verify the user id

  if (!req.user?.id) {
    return ApiError(res, 'Error !!!');
  }

  // -> Insert random outfits for this dude

  const result = await createExampleOutfits(req.user?.id);

  // -> verify

  if (!result) {
    return ApiError(res, 'No more to generate.');
  }

  // -> re-fetch all user outfits for the client

  const outfits = await prisma.outfit.findMany({ where: { userId: req.user?.id }, include: { items: true } })

  // return them

  return ApiSuccess(res, outfits);


}
/**
 * -------------------------------------------------------------------
 * Save a new outfit from PATCH Request
 */
export const updateUserOutfit = async (req: Request, res: Response) => {

  // -> Verify inputs

  const outfitId = req.params.id;
  if (!outfitId || typeof (outfitId) !== 'string') {
    return ApiError(res, 'Missing ID.');
  }

  // -> fetch the full body recieved

  let partialOutfit = JSON.parse(req.body.payload);

  // -> clear / rebuild items connections for prisma payload

  if ('itemsIds' in partialOutfit) {
    if (partialOutfit?.itemsIds) {
      partialOutfit.items = {
        set: partialOutfit.itemsIds.map((itemId: string) => { return { id: itemId } })
      }
      delete partialOutfit.itemsIds;
    }
    else {
      partialOutfit.items = { set: [] }
    }
  }

  // -> update the stuff with image if uploaded

  if (req.file?.filename) {
    partialOutfit.image = req.file.filename
  }
  else if (partialOutfit.image === 'undefined') {
    delete partialOutfit.image;
  }
  try {
    await prisma.outfit.update({ where: { id: outfitId, userId: req.user?.id }, data: partialOutfit });
  } catch (error) {
    return ApiError(res, 'Error updating outfit.')
  }

  // -> re-fetch it with it's items

  const outfitUpdatedWithItems = await prisma.outfit.findUnique({ where: { id: outfitId }, include: { items: true } })
  if (!outfitUpdatedWithItems) {
    return ApiError(res, 'Error Fetching outfit.');
  }

  // -> return the stuff

  return ApiSuccess(res, outfitUpdatedWithItems);


}