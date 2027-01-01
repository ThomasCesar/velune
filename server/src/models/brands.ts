import { prisma } from "../lib/prisma";
import { initialBrands } from "../data/brands";
/**
 * -------------------------------------------------
 * Create the default brands
 */
export async function createMissingBrands(): Promise<false | number> {

  // first, fetch brands that already exists

  const brandsExists = await prisma.brand.findMany();
  const brandsExistsNames = brandsExists.length > 0 ? brandsExists.map(b => b.name) : [];

  // insert the brands not already inserted

  const result = await prisma.brand.createMany({
    data: initialBrands.filter(initialBrand => !brandsExistsNames.includes(initialBrand.name)).map(b => {
      return {
        name: b.name,
        description: b.description,
        logo: b.logo,
        website: b.website
      }
    })
  })

  // done

  return result.count;
}