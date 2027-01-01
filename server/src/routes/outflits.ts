import multer from "multer";
import { Router } from "express"
import { verifyUser } from "../lib/auth";
import { createExampleOutfitsForUser, createUserOutfit, deleteUserOutfit, generateOutfitPictureForUser, getUserOutfits, updateUserOutfit } from "../controllers/outfits";
/**
 * -------------------------------------------------
 * instanciate upload lib
 */
const upload = multer({
  dest: 'uploads/outfits',
  limits: { fileSize: 10 * 1024 * 1024 } // 10mb per file
});
/**
 * -------------------------------------------------
 * Create the route
 */
const OutfitRouter = Router();
/**
 * ---------------------------------------------
 * middleware to veryfy user session on every request
 */
OutfitRouter.use(verifyUser)
/**
 * -------------------------------------------------
 * All the endpoints
 */
OutfitRouter.get('/', getUserOutfits)                                 // Get all the outfits for the user
OutfitRouter.get('/generate', generateOutfitPictureForUser)           // Generate an image from items
OutfitRouter.delete('/:id', deleteUserOutfit)                         // Delete an outfit for the user
OutfitRouter.post('/', upload.single('image'), createUserOutfit)      // Add an outfit for the user
OutfitRouter.get('/examples', createExampleOutfitsForUser)       // Create all the default outfits for the user
OutfitRouter.patch('/:id', upload.single('image'), updateUserOutfit)  // Update an outfit for the user
/**
 * -------------------------------------------------
 * Export the route
 */
export { OutfitRouter }