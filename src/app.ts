import  express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from 'cors'
import getEnv from "./utils/getEvn.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express()

app.use(
  cors({
    origin: getEnv("FRONTEND_URL"),
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => res.status(200).send('<h1>Server is running</h1>'))
app.get("/health", (req: Request, res: Response) => res.status(200).send('<h1>Server is running</h1>'))

app.use(errorHandler)

export default app;
