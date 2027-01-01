import { getOutfits } from "@/lib/outfits";
import { useEffect, useReducer, useState } from "react";
import type { OutfitWithItems } from "@customTypes/outfits";
import { OutfitsContext, type OutfitsReducerProps } from "./outfits-context";

function outfitsReducer(outfits: OutfitWithItems[], payload: OutfitsReducerProps): OutfitWithItems[] {
  switch (payload.action) {
    case "ADD":
      return [...outfits, ...payload.outfits];
    case "LOAD":
      return payload.outfits;
    case 'UPDATE':
      return outfits.map(outfit => {
        if (outfit.id == payload.id) {
          return { ...outfit, ...payload.outfit }
        }
        else {
          return outfit;
        }
      })
    case "DELETE":
      return outfits.filter(o => o.id !== payload.id);
  }
}

export default function OutfitsProvider({ children }: { children: React.ReactNode }) {

  const [outfits, dispatch] = useReducer(outfitsReducer, []);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadOutfits = async () => {
      const result = await getOutfits();
      const allOutfits = (result.success ? result.data : []);
      dispatch({ action: "LOAD", outfits: allOutfits });
      setLoaded(true);
    };
    loadOutfits();
  }, [])

  return (
    <OutfitsContext.Provider value={{ loaded, dispatch, outfits }}>
      {children}
    </OutfitsContext.Provider>
  )
}