import { prisma } from "../src/lib/prisma";
import { createMissingBrands } from "../src/models/brands";
import { createMissingDefaultItems } from "../src/models/items";
/**
 * ----------------------------------------
 * Main seeding method
 */
async function main() {

  // --- clearing user's outfits/items

  console.log('🌱 Clearing user\'s items/outfits...');
  await prisma.outfit.deleteMany();
  await prisma.item.deleteMany({ where: { userId: { not: null } } });

  // --- inserting missing Brands

  console.log('🌱 Inserting brands...');
  const nbInitialBrandsCreated = await createMissingBrands();
  if (false === nbInitialBrandsCreated) {
    throw new Error('No brands created.')
  }
  console.log(`Added ${nbInitialBrandsCreated > 0 ? `${nbInitialBrandsCreated} brands !` : `no brand.`}`);

  // --- inserting missing default items

  console.log('🌱 Inserting items...');
  const nbDefaultItemsCreated = await createMissingDefaultItems();
  if (false === nbDefaultItemsCreated) {
    throw new Error('No items created.')
  }
  console.log(`Added ${nbDefaultItemsCreated > 0 ? `${nbDefaultItemsCreated} items !` : `no items.`}`);

}
/**
 * -----------------------------------------
 * Launch the main seeding method
 */
main().catch((e) => {
  console.error('❌ Error seeding database:', e);
  process.exit(1);
})
  .finally(async () => {
    console.log('Sedding done succesfully !');
    process.exit(0);
  }); 