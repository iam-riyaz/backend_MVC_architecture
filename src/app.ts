import express, { Response } from "express";
import dotenv from "dotenv";
import { userRouter } from "./routes/user.route";
import { bookRouter } from "./routes/book.route";
import { connectDB } from "./config/db";
import path from "path";
import * as fs from "fs";

import { errors as celebrateErrors } from "celebrate";
dotenv.config();

import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

import swaggerdoc from "./assets/swagger/swagger.json";
import { authorRouter } from "./routes/author.route";
import { ensureDirectory } from "./utils/ensureDirectory";
import { UPLOAD_DIRECTORY } from "./constants/uploadDirectory";

const app = express();

app.use(express.json());

app.use(express.static("public"));


console.log("dir",UPLOAD_DIRECTORY)

ensureDirectory(UPLOAD_DIRECTORY);




// let myname="riyaz ahmad";

// export function myfn(myname:string) {
//   console.log(myname)
// }
// myfn(myname)
// console.log("pathDiretory: ", pathDiretory);

// if(!fs.existsSync(pathDiretory)){

//   fs.mkdirSync(pathDiretory)

// }

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerdoc));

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
