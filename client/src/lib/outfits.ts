import type { Item } from "@customTypes/items";
import type { Outfit, OutfitForCreate, OutfitForUpdate, OutfitWithItems } from "@customTypes/outfits";
import { apiDELETERequest, apiGETRequest, apiPATCHRequest, apiPOSTRequest } from "./api";
/**
 * --------------------------------------------------
 * Get all outfits
 */
export const getOutfits = async () => await apiGETRequest<OutfitWithItems[]>(`outfits`)
/**
 * --------------------------------------------------
 * Create a new outfit
 */
export const createOutfit = async (newOutfit: OutfitForCreate) => await apiPOSTRequest<OutfitWithItems>('outfits', newOutfit)
/**
 * -----------------------------------------------------------------------
 * For the curent user, load the default outfits in his wardrobe
 */
export const getExampleOutfits = async () => await apiGETRequest<OutfitWithItems[]>(`outfits/examples`)
/**
 * --------------------------------------------------
 * Partial update of an outfit
 */
export const updateOutfit = async (outfitId: Outfit['id'], partialOutfit: OutfitForUpdate) => await apiPATCHRequest<OutfitWithItems>(`outfits/${outfitId}`, partialOutfit)
/**
 * --------------------------------------------------
 * Delete an outfit
 */
export const deleteOutfit = async (outfitId: Outfit["id"]) => await apiDELETERequest(`outfits/${outfitId}`)
/**
 * ------------------------------------------------
 * Generate an outfit image from one or many Items
 */
export const generateOutfitPicture = async (itemsIds: Item['id'][]) => await apiGETRequest<string>(`outfits/generate?${new URLSearchParams({ itemsIds: itemsIds.join(',') }).toString()}`)
