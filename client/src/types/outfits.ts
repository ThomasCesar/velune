import type { Item } from "./items";
// ######################################################################## FROM SCHEMA
/**
 * ------------------------------------------------------------
 * Default type from schema : OutfitType
 */
export type OutfitCategory = "Other" | "Casual" | "Business" | "BusinessCasual" | "Sports"
/**
 * ------------------------------------------------------------
 * Default type from schema : Outfit
 */
export type Outfit = {
  name: string;
  id: string;
  description: string | null;
  createdAt: Date;
  image: string;
  favorite: boolean;
  userId: string;
  category: OutfitCategory;
}
// ######################################################################## CUSTOM TYPES
/**
 * ------------------------------------------------------------
 * Outfits returned by API : with items
 */
export type OutfitWithItems = Outfit & { items: Item[] }
/**
 * -----------------------------------------------------------
 * When creating an outfit from the client : 
 * no favorite information, it defaults to false
 * the image sent is a file or the filename of an existing 
 * image on the server.
 */
export type OutfitForCreate =
  Omit<Outfit, "id" | "image" | "items" | "userId" | "user" | 'favorite' | "createdAt">
  & { itemsIds: Item["id"][] }
  & { image: File | Outfit['image'] }
/**
 * -----------------------------------------------------------
 * When updating an outfit :
 * we can send the favorite information
 */
export type OutfitForUpdate = Partial<OutfitForCreate & { favorite: Outfit["favorite"] }>
/**
 * ------------------------------------------------------------
 * use all ItemType values as a simple array
 */
export const allOutfitCategories: { [k in OutfitCategory]: string } = {
  Business: "Business",
  Casual: "Casual",
  BusinessCasual: "Business-casual",
  Sports: "Sports",
  Other: "Other",
}
