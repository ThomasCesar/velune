import { apiGETRequest } from "./api";
import type { Brand } from "@customTypes/brands";
/**
 * ---------------------------------------------
 * Get all brands
 */
export const getBrands = async () => await apiGETRequest<Brand[]>(`brands`)
