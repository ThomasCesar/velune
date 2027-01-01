import { useContext } from "react";
import { BrandsContext } from "@/contexts/brands-context";

export default function useBrands() {
  const brandsContext = useContext(BrandsContext);
  if (!brandsContext) {
    throw new Error("Brands unavailable !");
  }
  return brandsContext;
}