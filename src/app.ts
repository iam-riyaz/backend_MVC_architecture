import express from "express";
import dotenv from "dotenv";
import { userRouter } from "./routes/user.route";
import {bookRouter} from "./routes/book.route"
import { connectDB } from "./config/db";
import {errors as celebrateErrors} from "celebrate"
dotenv.config();

import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

import swaggerdoc from "./assets/swagger/swagger.json"

const app = express();

app.use(express.json());



app.use('/api-docs',swaggerUi.serve, swaggerUi.setup(swaggerdoc))



app.get("/", (req, res) => {
  res.send("api is working");
});

app.use("/users", userRouter);

app.use("/books", bookRouter);

app.use(celebrateErrors());

const port = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`listening on port ${port}`);
  });
});
