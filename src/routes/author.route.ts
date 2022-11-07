import * as authorController from "../controllers/author.controller";
import  express  from "express";


export const authorRouter= express.Router();

authorRouter.post("/create",authorController.createAuthor)

authorRouter.get("/",authorController.getAuthors)

authorRouter.get("/:id",authorController.getSingleAuthor)

authorRouter.patch("/:id",authorController.updateSingleAuthor)

authorRouter.delete("/:id",authorController.deleteSingleAuthor)