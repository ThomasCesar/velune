import { Outfit } from "../types/outfits";
/**
 * ------------------------------------------------------
 * all the default outfits
 */
export const exampleOutfits: Omit<Outfit, "id" | "createdAt" | "userId" | "favorite">[] = [

  { name: "Date night", image: "openai-1796494268861.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "openai-1796494268864.png", description: "A date night outfit", category: "Business" },
  { name: "Date night", image: "openai-1796494268867.png", description: "A date night outfit", category: "Sports" },
  { name: "Date night", image: "openai-1796497782353.png", description: "A date night outfit", category: "Business" },
  { name: "Date night", image: "openai-1796516181300.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "openai-1796516465882.png", description: "A date night outfit", category: "Casual" },
  { name: "Date night", image: "openai-1796553077399.png", description: "A date night outfit", category: "Sports" },
  { name: "Date night", image: "openai-1796553174045.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "openai-1796553927139.png", description: "A date night outfit", category: "Casual" },
  { name: "Date night", image: "openai-1796562578352.png", description: "A date night outfit", category: "BusinessCasual" },
  { name: "Date night", image: "openai-1796562866176.png", description: "A date night outfit", category: "Business" },
  { name: "Date night", image: "openai-1796684061744.png", description: "A date night outfit", category: "Casual" },
  { name: "Date night", image: "openai-1796685068645.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "openai-1796744900829.png", description: "A date night outfit", category: "BusinessCasual" },
  { name: "Date night", image: "openai-1797081739699.png", description: "A date night outfit", category: "Sports" },
  { name: "Date night", image: "test-1796493165318.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "openai-1797122267842.png", description: "A date night outfit", category: "Other" },
  { name: "Date night", image: "outfit-1.jpg", description: "A date night outfit", category: "Other" },
  { name: "Mondays", image: "outfit-2.jpg", description: "Mondays", category: "Business" },
  { name: "Tuesdays", image: "outfit-3.jpg", description: "Wednesday", category: "Business" },
  { name: "Wednesdays", image: "outfit-4.jpg", description: "Mondays", category: "BusinessCasual" },
  { name: "Fridays", image: "outfit-5.jpg", description: "Mondays", category: "BusinessCasual" },
  { name: "Idontgiveafuck", image: "outfit-6.jpg", description: "Mondays", category: "Casual" },
  { name: "Whatever", image: "outfit-7.jpg", description: "Mondays", category: "Casual" },
  { name: "Whatever", image: "outfit-8.jpg", description: "Mondays", category: "Sports" },
  { name: "Whatever", image: "outfit-9.jpg", description: "Mondays", category: "Other" },
  { name: "Whatever", image: "outfit-10.jpg", description: "Mondays", category: "Other" },
  { name: "Whatever", image: "outfit-11.jpg", description: "Mondays", category: "Business" },
];