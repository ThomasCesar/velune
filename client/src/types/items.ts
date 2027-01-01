import type { Brand } from "./brands";

// ######################################################################## FROM SCHEMA
/**
 * ------------------------------------------------------------
 * Default type from schema : ItemType
 */
export type ItemType = "Other" | "Hat" | "Jacket" | "Shirt" | "TShirt" | "Sweater" | "Coat" | "Pants" | "Shorts" | "Shoes" | "Accessory";
/**
 * ------------------------------------------------------------
 * Default type from schema : ItemMaterial
 */
export type ItemMaterial = "Cotton" | "Wool" | "Silk" | "Linen" | "Hemp" | "Leather" | "Synthetic" | "Polyester" | "Nylon" | "Denim" | "Other";
/**
 * ------------------------------------------------------------
 * Default type from schema : Item
 */
export type Item = {
  name: string;
  id: string;
  description: string | null;
  createdAt: Date;
  image: string;
  materials: ItemMaterial[];
  type: ItemType;
  favorite: boolean;
  userId: string | null;
  brandId: string;
}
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