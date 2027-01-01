import { prisma } from "../lib/prisma";
import { Brand } from "../types/brands";
import { Request, Response } from "express";
import { Item, ItemType } from "../types/items";
import { ApiError, ApiSuccess } from "../lib/utils";
import { fetchItem, fetchItems, importInitialItems } from "../models/items";
/**
 * ----------------------------------------------------------
 * Get and return all user items
 */
export const getUserItems = async (req: Request, res: Response) => {

  // -> fetch all the user's items

  const items = await fetchItems({ userId: req.user?.id || '' })
  if (!items) {
    return ApiError(res, 'Items not found.');
  }

  // -> return

  return ApiSuccess(res, items);

}
/**
 * ----------------------------------------------------------
 * Get a single item by Id
 */
export const getUserItem = async (req: Request, res: Response) => {

  // -> Fetch input

  const itemId = req.params.id;
  if (!itemId || typeof (itemId) !== 'string') {
    return ApiError(res, 'Missing ID.');
  }

  // -> query

  const item = await fetchItem({ id: itemId, userId: req.user?.id || '' });
  if (!item) {
    return ApiError(res, 'Item not found.');
  }

  // -> return the item

  return ApiSuccess(res, item);
}
/**
 * -----------------------------------------------------------
 * Create item from post
 */
export const createUserItem = async (req: Request, res: Response) => {

  // -> get the name of the uploaded file 

  const fileUploadedName = req.file?.filename;
  if (!fileUploadedName) {
    return ApiError(res, 'Error Uploading file.');
  }

  // -> create the item in db

  let itemBody = JSON.parse(req.body.payload);
  itemBody.image = fileUploadedName;
  itemBody.userId = req.user?.id;
  const newItem = await prisma.item.create({ data: itemBody });

  // -> find the newly saved item, with brand/user

  const newItemCreated = await prisma.item.findUnique({ where: { id: newItem.id }, include: { brand: true } })
  if (!newItemCreated) {
    return ApiError(res, 'Error creating item.');
  }

  // -> return it

  return ApiSuccess(res, newItemCreated);

}
/**
 * ------------------------------------------------------------------------
 * Create the default items
 */
export const importInitialItemsForUser = async (req: Request<{}, {}, {}, { brandsIds: string, itemsTypes: string }>, res: Response) => {

  // -> verify inputs

  if (!req.user?.id) {
    return ApiError(res, 'No user.');
  }

  // -> fetch inputs : which types and whitch brands

  const brandsIds: Brand['id'][] = (req.query.brandsIds.length ? req.query.brandsIds.split('|') : []) as Brand['id'][];
  const itemsTypes: ItemType[] = (req.query.itemsTypes.length ? req.query.itemsTypes.split('|') : []) as ItemType[];

  // -> create all the items for the user

  const result = await importInitialItems(req.user.id, brandsIds, itemsTypes);
  if (false === result) {
    return ApiError(res, 'Error.');
  }
  else if (0 === result) {
    return ApiError(res, 'No more items to download.');
  }

  // -> return all the user's items

  const items = await fetchItems({ userId: req.user.id })
  if (!items) {
    return ApiError(res, 'Items not found.');
  }

  // -> return

  return ApiSuccess(res, items);

}
/**
 * ------------------------------------------------------------------
 * Update item from patch request
 */
export const updateUserItem = async (req: Request, res: Response) => {


  // -> Verify inputs

  const itemId = req.params.id;
  if (!itemId || typeof itemId !== 'string') {
    return ApiError(res, 'Wrong ID.');
  }

  // -> update the stuff ( with or without a new image if it has been uploaded )

  let itemFields: Partial<Item> = JSON.parse(req.body.payload);
  if (req.file?.filename) {
    itemFields.image = req.file.filename
  }
  try {
    await prisma.item.update({ where: { id: itemId, userId: req.user?.id }, data: itemFields });
  } catch (error) {
    return ApiError(res, 'Error updating item.');
  }

  // -> re-fetch the item, with brand/user

  const itemUpdated = await prisma.item.findUnique({ where: { id: itemId }, include: { brand: true } });
  if (!itemUpdated) {
    return ApiError(res, 'Error fetching updated item.');
  }

  // -> return it

  return ApiSuccess(res, itemUpdated);

}
/**
 * ---------------------------------------------------------------------------------
 * Delete a single Item
 */
export const deleteUserItem = async (req: Request, res: Response) => {

  // -> Verify inputs

  const itemId = req.params.id;
  if (!itemId || typeof itemId !== 'string') {
    return ApiError(res, 'Wrong ID.');
  }

  // -> delete the item

  try {
    await prisma.item.delete({ where: { id: itemId, userId: req.user?.id } })
  } catch (error) {
    return ApiError(res, 'Error deleting item.');
  }

  // -> done

  return ApiSuccess(res, true);
}