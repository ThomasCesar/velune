import "dotenv/config";
import cors from "cors";
import express from "express";
import { auth, authUser } from "./lib/auth";
import { UsersRouter } from "./routes/users";
import { ItemsRouter } from "./routes/items";
import { BrandsRouter } from "./routes/brands";
import { toNodeHandler } from "better-auth/node";
import { OutfitRouter } from "./routes/outflits";
import { ProfilesRouter } from "./routes/profiles";

const port = parseInt(process.env.PORT || "3000")
/**
 * Start express
 */
const app = express();
/**
 * CORS settings allow dev client, test client 
 * and production client to make requests
 */
app.use(cors({
  origin: [process.env.CLIENT_URL ?? ''],
  credentials: true,
  exposedHeaders: ['set-auth-token']
}));
/**
 * Every request will try to authenticate 
 * the user and log him
 */
app.use(authUser);
/**
 * Serve image/uploads as static files
 */
app.use('/uploads', express.static('uploads'));
/**
 * All the /auth requests are handled by 
 * better auth middleware
 */
app.all("/api/auth/{*any}", toNodeHandler(auth));
/**
 * insert the json middleware here
 */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb' }));
/**
 * all the business logic routes
 */
app.use('/users', UsersRouter);
app.use('/profiles', ProfilesRouter);
app.use('/items', ItemsRouter);
app.use('/outfits', OutfitRouter);
app.use('/brands', BrandsRouter);
/**
 * one route to chek the server config
 */
app.use('/config', (_, res) => res.json([
  `MODE: ${process.env.MODE}`,
  `PORT: ${process.env.PORT}`,
  `CLIENT_URL: ${process.env.CLIENT_URL}`,
  `DATABASE_URL: ${process.env.DATABASE_URL}`,
  `BETTER_AUTH_URL: ${process.env.BETTER_AUTH_URL}`,
]));
/**
 * anything else -> GTFO
 */
app.all('/{*any}', (req, res) => res.send(`🏠`));
/**
 * Start server
 */
app.listen(port, () => console.log(`SERVER STARTED ON PORT ${port}`));