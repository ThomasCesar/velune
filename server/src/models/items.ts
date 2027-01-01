import { User } from "../types/users";
import { prisma } from "../lib/prisma";
import { Brand } from "../types/brands";
import { initialBrands } from "../data/brands";
import { allItemTypes, Item, ItemForCreate, ItemType, ItemWithBrand } from "../types/items";
/**
 * ----------------------------------------------------------
 * Type predicate to check a string is itemType
 */
const isItemType = (value: string): value is ItemType => {
  return Object.prototype.hasOwnProperty.call(allItemTypes, value);
}
/**
 * --------------------------------------------------------------------
 * When seeding, create default items that have not yet been created 
 * form raw data
 */
export async function createMissingDefaultItems(): Promise<false | number> {

  // fetch default items ( with no idUser )

  const itemsDefaultCreated = await fetchItems({ userId: null });
  const itemsDefaultCreatedImages = (itemsDefaultCreated ? itemsDefaultCreated.map(i => i.image) : []);

  // for all brands specified

  var globalCount = 0;
  for (let index = 0; index < initialBrands.length; index++) {

    // verif

    const initialBrand = initialBrands[index];
    if (!initialBrand.items || !initialBrand.items.length) {
      continue;
    }

    // fetch the brand ID

    const brandInfo = await prisma.brand.findFirst({ where: { name: initialBrand.name } });
    if (!brandInfo) {
      continue;
    }

    // for this brand, find the items missing

    const brandDefaultItemsNotInserted = initialBrand.items.filter(i => !itemsDefaultCreatedImages.includes(i.image));
    if (!brandDefaultItemsNotInserted.length) {
      continue;
    }

    // insert all the items

    const result = await prisma.item.createMany({
      data: brandDefaultItemsNotInserted.map(item => {
        return { ...item, ...{ brandId: brandInfo.id, userId: null } }
      })
    });

    // count

    if (result.count) {
      globalCount += result.count;
    }

  }

  // --> return

  return globalCount;

}
/**
 * --------------------------------------------------------------------
 * Props for the main fetching items method
 */
type searchItemsProps = {
  ids?: string[],
  userId?: User['id'] | null,
  type?: ItemType[],
  favorite?: Item['favorite'],
  withBrand?: boolean
}
/**
 * --------------------------------------------------------------------
 * Find some Items, with a lot of filters
 */
export async function fetchItems({ ids, userId, type, favorite, withBrand = true }: searchItemsProps): Promise<ItemWithBrand[]> {

  // -> query items

  const itemsFound = await prisma.item.findMany({
    where: {
      ...(ids !== undefined ? { id: { in: ids } } : {}),
      ...(userId !== undefined ? { userId: userId } : {}),
      ...(type && type.length ? { type: { in: type } } : {}),
      ...(favorite !== undefined ? { favorite: favorite } : {})
    },
    include: { brand: withBrand }
  })

  // -> return items

  return itemsFound;
}
/**
 * -----------------------------------------------------------------------
 * Find one item with it's id
 */
export async function fetchItem({ id, userId }: { id: Item['id'], userId?: User['id'] }): Promise<false | ItemWithBrand> {

  // -> query for one item

  const items = await fetchItems({ ids: [id], userId });

  // -> found it ?

  if (!items || !items.length) {
    return false;
  }

  // -> return it

  return items[0];

}
/**
 * --------------------------------------------------------------------------
 * For a user, import the initial items he does not have yet
 */
export async function importInitialItems(userId: User['id'], brandsIds: Brand['id'][], itemsTypes: ItemType[]): Promise<false | number> {

  // fetch the items the user already has

  const itemsAlreadySaved = await fetchItems({ userId: userId });
  const itemsAlreadySavedImages = itemsAlreadySaved.length ? itemsAlreadySaved.map(i => i.image) : [];

  // fetch all the initial items ( userID = null ) that the user does not already have

  const allInitialItemsToGet = await prisma.item.findMany({
    where: {
      AND: [
        { userId: null },
        { type: itemsTypes.length ? { in: itemsTypes } : undefined },
        { brandId: brandsIds.length ? { in: brandsIds } : undefined },
        { image: { notIn: itemsAlreadySavedImages } }
      ]
    }
  })
  if (!allInitialItemsToGet) {
    return 0;
  }

  // save them for the user

  const result = await prisma.item.createMany({
    data: allInitialItemsToGet.map(item => {
      return {
        name: item.name,
        image: item.image,
        description: item.description,
        type: item.type,
        materials: item.materials,
        userId: userId,
        brandId: item.brandId
      }
    })
  })

  // Done

  return result.count ?? 0;
}