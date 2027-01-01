import { Brand } from "./brands";
import { Item as PrismaItem, ItemType as PrismaItemType, ItemMaterial as PrismaItemMaterial } from "../../generated/prisma/client";
// ######################################################################## FROM SCHEMA
/**
 * ------------------------------------------------------------
 * Default type from schema : ItemType
 */
export type ItemType = PrismaItemType;
/**
 * ------------------------------------------------------------
 * Default type from schema : ItemMaterial
 */
export type ItemMaterial = PrismaItemMaterial;
/**
 * ------------------------------------------------------------
 * Default type from schema : Item
 */
export type Item = PrismaItem;
// ######################################################################## CUSTOM TYPES
/**
 * ------------------------------------------------------------
 * Custom type : the items used in the client contain 
 * the brand infos
 */
export type ItemWithBrand = Item & { brand?: Brand }
/**
 * -----------------------------------------------------------
 * Type for creating item : 
 * the user will be automatically assigned
 * the favorite info is not included on creationg, defaults to false
 * this type will be used by the client -> the image sent is a file
 */
export type ItemForCreate = Omit<Required<Item>, 'id' | 'image' | 'brand' | 'userId' | 'user' | 'favorite' | 'createdAt'> & { image: File }
/**
 * -----------------------------------------------------------
 * Type for updating an item :
 * same as for creation, but we re-ad the favorite field
 */
export type ItemForUpdate = Partial<ItemForCreate & { favorite: Item['favorite'] }>;
/**
 * ------------------------------------------------------------
 * all ItemType values and labels for the client
 */
export const allItemTypes: { [K in ItemType]: string } = {
  Accessory: "Accessory",
  Hat: "Hat",
  Jacket: "Jacket",
  Pants: "Pants",
  Shorts: "Shorts",
  Shirt: "Shirt",
  Sweater: "Sweater",
  Coat: "Coat",
  Shoes: "Shoes",
  Other: "Other",
  TShirt: "T-Shirt"
}
/**
 * ------------------------------------------------------------
 * Default item type when creating a new one
 */
export const defaultItemType: ItemType = "Shirt";
/**
 * ------------------------------------------------------------
 * all ItemType values and labels for the client
 */
export const allItemMaterials: { [K in ItemMaterial]: string } = {
  Cotton: "Cotton",
  Leather: "Leather",
  Linen: "Linen",
  Synthetic: "Synthetic",
  Wool: "Wool",
  Hemp: "Hemp",
  Nylon: "Nylon",
  Polyester: "Polyester",
  Silk: "Silk",
  Denim: "Denim",
  Other: "Other"
}
/**
 * -----------------------------------------------------------
 * Default item material when creating 
 */
export const defaultItemMaterial: ItemMaterial = "Cotton";