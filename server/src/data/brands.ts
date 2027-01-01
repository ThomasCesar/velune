import { Item } from "../types/items";
import { Brand } from "../types/brands";
/**
 * ---------------------------------------------
 * Types for mock item
 */
type InitialItem = Omit<Item, "id" | "createdAt" | "userId" | "brandId" | "favorite">;
/**
 * ----------------------------------------------
 * Types for mock brand
 */
type initialBrand = Omit<Brand, "id" | "createdAt"> & { items?: InitialItem[] };
/**
 * ---------------------------------------------
 * all the mock/default brands, with some 
 * starting items
 */
export const initialBrands: initialBrand[] = [

  // _________ MASSIMO DUTTI

  {
    name: "Massimo Dutti",
    description: "Massimo Dutti est une marque espagnole de vêtements.",
    logo: "https://static.massimodutti.net/3/static2/itxwebstandard/logo/logo.png",
    website: "https://www.massimodutti.com/fr/",
    items: [

      { type: "Shirt", name: "T-shirt", description: "A very nice T-shirt", image: "t-shirt-1.webp", materials: ["Cotton"] },
      { type: "Shirt", name: "T-shirt", description: "A very nice T-shirt", image: "t-shirt-2.webp", materials: ["Cotton"] },

      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-1.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-2.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-3.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-4.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-5.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-6.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-7.webp", materials: ["Cotton"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-8.webp", materials: ["Cotton"] },

      { type: "Jacket", name: "Jacket", description: "A very nice Jacket", image: "jacket-1.webp", materials: ["Leather"] },
      { type: "Jacket", name: "Jacket", description: "A very nice Jacket", image: "jacket-2.webp", materials: ["Synthetic"] },

      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-1.webp", materials: ["Synthetic", "Cotton"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-2.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-3.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-4.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-5.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-6.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Shirt", description: "A very nice Shirt", image: "shirt-7.webp", materials: ["Synthetic"] },
      { type: "Shirt", name: "Polo", description: "A very nice polo", image: "polo-2.webp", materials: ["Cotton"] },

      { type: "Sweater", name: "Blue sweater", description: "A nice Sweater", image: "sweater-1.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Blue sweater", description: "A nice Sweater", image: "sweater-2.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Yellow sweater", description: "A nice Sweater", image: "sweater-3.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Brown sweater", description: "A nice Sweater", image: "sweater-4.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Red sweater", description: "A nice Sweater", image: "sweater-5.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-6.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-10.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-11.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-12.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-13.webp", materials: ["Wool"] },
      { type: "Sweater", name: "Light sweater", description: "A nice Sweater", image: "sweater-14.webp", materials: ["Wool"] },

      { type: "Shoes", name: "Boat shoes", description: "Nice Shoes", image: "shoes-1.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-2.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-3.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-4.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-5.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-6.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-7.webp", materials: ["Leather"] },
      { type: "Shoes", name: "Chelsea boots", description: "Nice Shoes", image: "shoes-8.webp", materials: ["Leather"] },

      { type: "Hat", name: "Hat", description: "A very nice Hat", image: "hat-1.webp", materials: ["Synthetic"] }
    ]
  },

  // _________ ZARA

  {
    name: "Zara",
    description: "Zara est aussi une marque espagnole de vêtements.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg",
    website: "https://www.zara.com/fr/",
    items: [
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-4.jpg", materials: ["Denim"] },
      { type: "Pants", name: "Pants", description: "A very nice Pants", image: "pants-5.jpg", materials: ["Cotton"] },
      { type: "Pants", name: "Ugly", description: "A Ugly Pants", image: "pants-6.jpg", materials: ["Cotton"] },
      { type: "Pants", name: "Ugly", description: "A Ugly Pants", image: "pants-7.jpg", materials: ["Cotton"] },
      { type: "Shirt", name: "White polo", description: "A very nice polo", image: "polo-1.png", materials: ["Cotton"] },
      { type: "Shirt", name: "White polo", description: "A very nice polo", image: "polo-3.jpg", materials: ["Cotton"] },
      { type: "Jacket", name: "Jacket", description: "A very nice Jacket", image: "jacket-3.jpg", materials: ["Leather"] },
      { type: "Jacket", name: "Weird blue jacket", description: "A Weird blue jacket", image: "jacket-4.jpg", materials: ["Cotton"] },
      { type: "Jacket", name: "Ugly", description: "A Ugly jacket", image: "jacket-5.jpg", materials: ["Synthetic"] },
      { type: "Coat", name: "Coat", description: "A very nice Coat", image: "coat-1.jpg", materials: ["Polyester"] },
      { type: "Coat", name: "Coat", description: "A very nice Coat", image: "coat-2.jpg", materials: ["Polyester"] },
      { type: "Sweater", name: "Dark sweater", description: "A nice Sweater", image: "sweater-7.jpg", materials: ["Cotton"] },
      { type: "Sweater", name: "Dark sweater", description: "A nice Sweater", image: "sweater-8.jpg", materials: ["Cotton"] },
      { type: "Sweater", name: "Dark sweater", description: "A nice Sweater", image: "sweater-9.jpg", materials: ["Cotton"] }
    ]
  },

  // _________ RALPH LAUREN

  {
    name: "Ralph Lauren",
    description: "Ralph Lauren est une marque américaine de vêtements.",
    logo: "https://logos-marques.com/wp-content/uploads/2022/03/Lauren-Ralph-Lauren-logo.png",
    website: "https://www.ralphlauren.fr/",
    items: [
      { type: "Shirt", name: "Polo", description: "A very nice polo", image: "polo-1.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Polo", description: "A very nice polo", image: "polo-4.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Polo", description: "A very nice polo", image: "polo-5.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Polo", description: "A very nice polo", image: "polo-6.png", materials: ["Cotton"] },
      { type: "Pants", name: "Weird Pants", description: "A very nice Pants", image: "pants-11.png", materials: ["Cotton"] },
      { type: "Pants", name: "Weird Pants", description: "A very nice Pants", image: "pants-12.png", materials: ["Cotton"] },
    ]
  },

  // _________ VERSACE

  {
    name: "Versace",
    description: "Versace est une marque italienne de vêtements.",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbTaB3f_aX41lxpHNm99Iej5UwGlp9LZ9iAWI8Wkz_VQ&s=10",
    website: "https://www.versace.com/fr",
    items: [
      { type: "Shirt", name: "Weird shirt", description: "A very nice shirt", image: "shirt-8.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Weird shirt", description: "A very nice shirt", image: "shirt-9.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Weird shirt", description: "A very nice shirt", image: "shirt-10.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Weird shirt", description: "A very nice shirt", image: "shirt-11.png", materials: ["Cotton"] },
      { type: "Sweater", name: "Weird Sweater", description: "A very nice Sweater", image: "sweater-15.png", materials: ["Cotton"] },
      { type: "Sweater", name: "Weird Sweater", description: "A very nice Sweater", image: "sweater-16.png", materials: ["Cotton"] },
      { type: "Pants", name: "Weird Pants", description: "A very nice Pants", image: "pants-9.png", materials: ["Cotton"] },
      { type: "Pants", name: "Weird Pants", description: "A very nice Pants", image: "pants-10.png", materials: ["Cotton"] },
    ]
  },

  // _________ DESIGUAL

  {
    name: "Desigual",
    description: "Desigual est une marque de vêtements moches.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/52/Desigual_logo_black.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original",
    website: "https://www.desigual.com/fr_FR/",
    items: [
      { type: "Shorts", name: "Shorts", description: "A very nice Pants", image: "shorts-1.jpg", materials: ["Cotton"] },
      { type: "Pants", name: "Weird Pants", description: "A very nice Pants", image: "pants-13.webp", materials: ["Cotton"] },
    ]
  },

  // _________ MANGO

  {
    name: "Mango",
    description: "Just Mango, whatever.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Mango-logo.jpg",
    website: "https://shop.mango.com/fr",
    items: [
      { type: "Pants", name: "Costume pants", description: "", image: "pants-14.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Costume Shirt", description: "", image: "shirt-12.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Costume Shirt", description: "", image: "shirt-13.png", materials: ["Cotton"] },
      { type: "Shirt", name: "Costume Gilet", description: "", image: "shirt-14.png", materials: ["Cotton"] },
      { type: "Shoes", name: "Shoes", description: "", image: "shoes-9.png", materials: ["Cotton"] },
      { type: "Accessory", name: "Bow Tie", description: "", image: "tie-1.png", materials: ["Cotton"] },
      { type: "Accessory", name: "Tie", description: "", image: "tie-2.png", materials: ["Cotton"] },
    ]
  }

]