import express, { Response } from "express";
import dotenv from "dotenv";
import { userRouter } from "./routes/user.route";
import {bookRouter} from "./routes/book.route"
import { connectDB } from "./config/db";
import path from "path";

import {errors as celebrateErrors} from "celebrate"
dotenv.config();

import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

import swaggerdoc from "./assets/swagger/swagger.json"
import { authorRouter } from "./routes/author.route";

const app = express();

app.use(express.json());

let options={
  dotfile: "ignore",
  etag:true,
  extensions: ["htm","html","jpeg","jpg","png"],
  index:false,
  maxAge:"7d",
  redirect:false,
 
}

app.use(express.static('public'));




app.use('/api-docs',swaggerUi.serve, swaggerUi.setup(swaggerdoc))



app.get("/", (req, res) => {
  res.send("api is working");
});

app.use("/users", userRouter);

app.use("/books", bookRouter);

app.use("/author", authorRouter);

app.use(celebrateErrors());

const port = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`listening on port ${port}`);
  });
});
