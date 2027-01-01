import { createContext } from "react";
import type { Item, ItemWithBrand } from "@customTypes/items";

export type ItemsDispatcherProps = {
  action: 'ADD' | 'LOAD',
  items: ItemWithBrand[]
} |
{
  action: 'DELETE',
  id: Item["id"]
} |
{
  action: 'UPDATE',
  id: Item["id"],
  item: Partial<Item>
}

type ItemsContextProps = {
  loaded: boolean,
  items: ItemWithBrand[],
  dispatch: React.ActionDispatch<[payload: ItemsDispatcherProps]>
}

export const ItemsContext = createContext<ItemsContextProps | null>(null);