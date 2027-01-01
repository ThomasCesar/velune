import { Router } from "express";
import { verifyUser } from "../lib/auth";
import { getCurrentUser } from "../controllers/users";
/**
 * ---------------------------------------------
 * Nous créeons un `Router` Express, il nous permet 
 * de créer des routes en dehors du fichier `src/index.ts`
 */
const UsersRouter = Router()
/**
 * ---------------------------------------------
 * middleware to veryfy user session on every request
 */
UsersRouter.use(verifyUser)
/**
 * ---------------------------------------------
 * All the endpoints
 */
UsersRouter.get('/me', getCurrentUser)    // see current user
// ....
/**
 * ---------------------------------------------
 * On expose notre controller pour l'utiliser 
 * dans `src/index.ts`
 */
export { UsersRouter }