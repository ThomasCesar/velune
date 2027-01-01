import { getItems } from "@/lib/items";
import type { Item } from "@customTypes/items";
import { useEffect, useReducer, useState } from "react";
import { ItemsContext, type ItemsDispatcherProps } from "@/contexts/items-context";
/**
 * ------------------------------------------------------------
 * Trucs
 */
function itemsReducer(items: Item[], payload: ItemsDispatcherProps) {
  switch (payload.action) {
    case 'LOAD':
      return payload.items;
    case 'ADD':
      return [...items, ...payload.items];
    case "UPDATE":
      return items.map(item => {
        if (item.id == payload.id) {
          return { ...item, ...payload.item };
        }
        else {
          return item;
        }
      })
    case "DELETE":
      return items.filter(item => item.id !== payload.id);
  }
}
/**
 * -------------------------------------------------------
 * Truc 
 */
export function ItemsProvider({ children }: { children: React.ReactNode }) {

  const [items, dispatchItems] = useReducer(itemsReducer, []);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const getAllItems = async () => {
      const result = await getItems();
      const items = (result.success ? result.data : []);
      dispatchItems({ action: "LOAD", items: items });
      setIsLoaded(true);
    }
    getAllItems();
    return () => { }
  }, [])

  return (
    <ItemsContext.Provider value={{ loaded: isLoaded, items: items, dispatch: dispatchItems }}>
      {children}
    </ItemsContext.Provider>
  )
}


