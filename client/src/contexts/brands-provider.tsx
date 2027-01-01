import type React from "react";
import { getBrands } from "@/lib/brands";
import type { Brand } from "@customTypes/brands";
import { useEffect, useReducer, useState } from "react";
import { BrandsContext, type BrandsDispatcherProps } from "./brands-context";
/**
 * --------------------------------------------
 * dfgfd
 */
function brandsReducer(brands: Brand[], payload: BrandsDispatcherProps): Brand[] {
  switch (payload.action) {
    case "LOAD":
      return payload.brands;
    case "DELETE":
      return brands.filter(b => b.id !== payload.id);
  }
}
/**
 * ---------------------------------------------
 * dsfgdf
 */
export default function BrandsProvider({ children }: { children: React.ReactNode }) {
  const [brands, dispatch] = useReducer(brandsReducer, [])
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const fetchBrands = async () => {
      const results = await getBrands();
      const brands = (results.success ? results.data : []);
      dispatch({ action: "LOAD", brands: brands });
      setIsLoaded(true);
    }
    fetchBrands();
  }, [])
  return (
    <BrandsContext.Provider value={{ loaded: isLoaded, brands, dispatch }} >{children}</BrandsContext.Provider>
  )
}