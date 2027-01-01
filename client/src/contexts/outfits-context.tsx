import { createContext } from "react";
import type { Outfit, OutfitWithItems } from "@customTypes/outfits";

export type OutfitsReducerProps = {
  action: 'ADD' | 'LOAD',
  outfits: OutfitWithItems[]
} |
{
  action: 'UPDATE',
  id: Outfit['id'],
  outfit: Partial<OutfitWithItems>
} |
{
  action: 'DELETE',
  id: Outfit["id"]
}

type OutfitsContextProps = {
  loaded: boolean,
  outfits: OutfitWithItems[],
  dispatch: React.ActionDispatch<[payload: OutfitsReducerProps]>
}

export const OutfitsContext = createContext<OutfitsContextProps | null>(null);