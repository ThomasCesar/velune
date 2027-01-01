import multer from "multer"
import { Router } from "express"
import { verifyUser } from "../lib/auth";
import { createUserItem, importInitialItemsForUser, deleteUserItem, getUserItem, getUserItems, updateUserItem } from "../controllers/items";
/**
 * -------------------------------------------------
 * instanciate upload lib
 */
const upload = multer({
  dest: 'uploads/items',
  limits: { fileSize: 10 * 1024 * 1024 } // 10mb per file
});
/**
 * ---------------------------------------------
 * Nous créeons un `Router` Express, il nous permet de créer 
 * des routes en dehors du fichier `src/index.ts`
 */
const ItemsRouter = Router()
/**
 * ---------------------------------------------
 * middleware to veryfy user session on every request
 */
ItemsRouter.use(verifyUser)
/**
 * ---------------------------------------------
 * all the endpoints
 */
ItemsRouter.get('/', getUserItems)                                      // get all items of the current user
ItemsRouter.get('/import', importInitialItemsForUser)                  // Create all the missing initial items for the user
ItemsRouter.get('/:id', getUserItem)                                    // get one item of the current user
ItemsRouter.post('/', upload.single('image'), createUserItem)           // Create an item for the current user
ItemsRouter.patch('/:id', upload.single('image'), updateUserItem)       // update an item of the current user
ItemsRouter.delete('/:id', deleteUserItem)                              // delete an item of the current user
/**
 * ---------------------------------------------
 * On expose notre controller pour l'utiliser dans `src/index.ts`
 */
export { ItemsRouter }