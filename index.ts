import express, { Express } from "express";
import dotenv from "dotenv";
import cors from "cors";

import cookieParser from "cookie-parser";
import bodyParser from "body-parser"
import * as database from "./config/database";

import mainV1Router from "./api/v1/router/index.router";

const app: Express = express();
const port: number | string = process.env.PORT || 3000;

dotenv.config();
database.connect();
app.use(bodyParser.json());
app.use(cors());
app.use(cookieParser());
mainV1Router(app);




app.listen(port, () => {
  console.log('App listen')
});



