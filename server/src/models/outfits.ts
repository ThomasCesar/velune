import fs from "fs";
import path from "path";
import OpenAI from "openai";
import { fetchItems } from "./items";
import { User } from "../types/users";
import { prisma } from "../lib/prisma";
import { exampleOutfits } from "../data/outfits";
import { OutfitCategory } from "../types/outfits";
import { BetaResponseInputMessageContentList } from "openai/resources/beta.mjs";
/**
 * ----------------------------------------------------------
 * Create random outfits for a user
 */
export async function createExampleOutfits(userId: User['id']): Promise<number> {

  // -> Fitst verify the user ID

  if (!userId.length) {
    return 0;
  }

  // -> first fetch the user's already created outfits

  const userOutfits = await prisma.outfit.findMany({ where: { userId: userId } });
  const userOutfitsImages = userOutfits.length ? userOutfits.map(o => o.image) : [];

  // -> first fetch the user's items, with which we will create the outfits ( optional )

  const userItems = await fetchItems({ userId: userId });
  const userItemsIds = userItems.map(i => i.id);

  // -> then create the outfits, assog them random items

  let total = 0;
  for (let index = 0; index < exampleOutfits.length; index++) {
    if (userOutfitsImages.includes(exampleOutfits[index].image)) {
      continue;
    }
    let randomItemsKeys = [];
    for (let k = 0; k < Math.floor(Math.random() * userItemsIds.length); k++) {
      randomItemsKeys.push(userItemsIds[Math.floor(Math.random() * userItemsIds.length)]);
    }
    randomItemsKeys = Array.from(new Set(randomItemsKeys));
    await prisma.outfit.create({
      data: {
        name: exampleOutfits[index].name,
        image: exampleOutfits[index].image,
        description: exampleOutfits[index].description,
        category: exampleOutfits[index].category as OutfitCategory,
        userId: userId,
        items: {
          connect: randomItemsKeys.map(oneRandomItemId => { return { id: oneRandomItemId } })
        }
      }
    })
    total++;
  }

  // -> all good

  return total;


}
/**
 * -----------------------------------------------------------
 * Pour un utilisateur, générer une image d'outfit à partir 
 * d'items
 */
export async function generateOutfitPicture(profileImage: string, itemsImages: string[]): Promise<false | string> {

  // --> Verification

  if (!profileImage || !itemsImages.length) {
    return false;
  }

  // --> building the payload, adding the main prompt

  const openAiResponseBodyContent: BetaResponseInputMessageContentList = [
    {
      type: "input_text",
      text: "Generate an image of what this person would look like with those clothing items. The result should look like a fashion shoot where the person in standing casually, fully visible in a white background."
    }
  ]

  // Adding profile image in B64

  const __dirname = import.meta.dirname;
  const B64 = fs.readFileSync(path.join(__dirname, `../../uploads/profiles/${profileImage}`), "base64");
  openAiResponseBodyContent.push({
    type: "input_image",
    image_url: `data:image/png;base64,${B64}`,
    detail: "low"
  })

  // Adding all images in B64

  for (let index = 0; index < itemsImages.length; index++) {
    const B64 = fs.readFileSync(path.join(__dirname, `../../uploads/items/${itemsImages[index]}`), "base64");
    openAiResponseBodyContent.push({
      type: "input_image",
      image_url: `data:image/png;base64,${B64}`,
      detail: "low"
    })
  }

  // --> sending the request, generating the image

  const openai = new OpenAI();
  const response = await openai.responses.create({
    model: "gpt-6.2-astra",
    input: [
      {
        role: "user",
        content: openAiResponseBodyContent
      }
    ],
    tools: [
      {
        type: "image_generation",
        model: "gpt-image-2.5-flare",
        quality: "low",
        size: "1024x1536",
        output_format: "png",
        "moderation": "low"
      }
    ],
  });

  // --> Extracting result, saving image

  var outPutFileName = '';
  const imageData = response.output
    .filter((output) => output.type === "image_generation_call")
    .map((output) => output.result);

  if (imageData.length > 0) {
    const imageBase64 = imageData[0];
    if (!imageBase64) {
      console.log("Image generation returned no image.");
      return false;
    }
    outPutFileName = `openai-${new Date().getTime()}.png`;
    fs.writeFileSync(
      path.join(__dirname, `../../uploads/outfits/${outPutFileName}`),
      Buffer.from(imageBase64, "base64")
    );
  } else {
    console.log(response.output_text);
    return false;
  }

  // --> return the image file name, it is saved in the outfit folder

  return outPutFileName;

}



