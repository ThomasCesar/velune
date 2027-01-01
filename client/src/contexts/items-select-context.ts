import { createContext } from "react";
import type { Item, ItemWithBrand } from "@customTypes/items";

type ItemsSelectContextProps = {
  selectedIds: Item["id"][],
  action: (item: ItemWithBrand) => void
}

export const ItemsSelectContext = createContext<ItemsSelectContextProps | null>(null) 