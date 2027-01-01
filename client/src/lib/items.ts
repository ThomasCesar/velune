import type { Brand } from "@customTypes/brands";
import type { Item, ItemForCreate, ItemForUpdate, ItemType } from "@customTypes/items";
import { apiDELETERequest, apiGETRequest, apiPATCHRequest, apiPOSTRequest } from "./api";
/**
 * ---------------------------------------------------------------------
 * Creating an Item
 */
export const createItem = async (newItem: ItemForCreate) => await apiPOSTRequest<Item>(`items`, newItem)
/**
 * ---------------------------------------------------------------------
 * Get some/all items
 */
export const getItems = async () => await apiGETRequest<Item[]>(`items`)
/**
 * -----------------------------------------------------------------------
 * For the curent user, load the default items in his wardrobe
 */
export const importItems = async (brandsIds: Brand['id'][], itemsTypes: ItemType[]) => await apiGETRequest<Item[]>(`items/import?brandsIds=${brandsIds.join('|')}&itemsTypes=${itemsTypes.join('|')}`)
/**
 * ---------------------------------------------------------------------
 * Partial update of an item
 */
export const updateItem = async (itemId: Item["id"], partialItem: ItemForUpdate) => await apiPATCHRequest<Item>(`items/${itemId}`, partialItem)
/**
 * ---------------------------------------------------------------------
 * Delete an item
 */
export const deleteItem = async (itemId: string) => await apiDELETERequest(`items/${itemId}`)
