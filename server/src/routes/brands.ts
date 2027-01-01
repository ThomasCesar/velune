import { Router } from "express"
import { verifyUser } from "../lib/auth"
import { createBrand, deleteBrand, getBrand, getBrands } from "../controllers/brands"
/**
 * ---------------------------------------------
 * Nous créeons un `Router` Express, il nous permet de créer 
 * des routes en dehors du fichier `src/index.ts`
 */
const BrandsRouter = Router()
/**
 * ---------------------------------------------
 * middleware to veryfy user session on every request
 */
BrandsRouter.use(verifyUser)
/**
 * ---------------------------------------------
 * All the endpoints
 */
BrandsRouter.get('/', getBrands)            // get all
BrandsRouter.get('/:id', getBrand)          // get one
BrandsRouter.post('/', createBrand)         // create one
BrandsRouter.delete('/:id', deleteBrand)    // delete one
/**
 * ---------------------------------------------
 * On expose notre controller pour l'utiliser 
 * dans `src/index.ts`
 */
export { BrandsRouter }