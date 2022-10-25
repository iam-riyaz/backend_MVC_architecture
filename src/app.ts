import express from "express";
import dotenv from "dotenv";
import { userRouter } from "./routes/user.route";
import { connectDB } from "./config/db";
dotenv.config();

import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

import swaggerdoc from "./assets/swagger/swagger.json"

const app = express();

app.use(express.json());

// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerJSDoc));

// const options = {
//   definition: {
//     openapi: "3.0.1",
//     info: {
//       title: "typecsript CRUD app using swagger",
//       version: "1.0.0",
//     },
//     servers: [
//       {
//         url: "http://localhost:3000/",
//       },
//     ],
//   },

//   apis: ["./app.ts"],
// };

// const swaggerSpec= swaggerJSDoc(swagerdoc);

app.use('/api-docs',swaggerUi.serve, swaggerUi.setup(swaggerdoc))



app.get("/", (req, res) => {
  res.send("api is working");
});

app.use("/users", userRouter);

const port = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`listening on port ${port}`);
  });
});
