import multer from "multer";
import { Router } from "express";
import { verifyUser } from "../lib/auth";
import { setUserProfile, getUserProfile, deleteUserData } from "../controllers/profiles";
/**
 * -------------------------------------------------
 * instanciate upload lib
 */
const upload = multer({
  dest: 'uploads/profiles',
  limits: { fileSize: 10 * 1024 * 1024 } // 10mb per file
});
/**
 * ---------------------------------------------
 * Nous créeons un `Router` Express, il nous permet 
 * de créer des routes en dehors du fichier `src/index.ts`
 */
const ProfilesRouter = Router()
/**
 * ---------------------------------------------
 * middleware to verify user session on every request
 */
ProfilesRouter.use(verifyUser)
/**
 * ---------------------------------------------
 * Endpoints
 */
ProfilesRouter.put('/', upload.single('image'), setUserProfile)     // create/Save profile for this user
ProfilesRouter.get('/', getUserProfile)                            // get the one saved for the user
ProfilesRouter.delete('/all', deleteUserData)                      // Delete user profile and data
/**
 * ---------------------------------------------
 * On expose notre controller pour l'utiliser 
 * dans `src/index.ts`
 */
export { ProfilesRouter }