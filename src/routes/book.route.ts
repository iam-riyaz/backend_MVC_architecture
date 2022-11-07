import express  from "express"
import * as bookController from "../controllers/book.controller"
import { fileUploadMiddleware } from "../middleware/fileUpload";
import * as validation from "../middleware/validation/bookValidation"

export const bookRouter= express.Router();

bookRouter.post("/create",fileUploadMiddleware("cover"), validation.createBookValidator ,bookController.createBook);

bookRouter.get("/",bookController.getBooks);

bookRouter.get("/:id", bookController.getSingleBook)

bookRouter.patch("/:id",fileUploadMiddleware("cover"), validation.updateBookValidator,bookController.updateSingleBook);

bookRouter.delete("/:id", bookController.deleteSingleBook);
