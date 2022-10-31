import express  from "express"
import * as bookController from "../controllers/book.controller"
import * as validation from "../middleware/validation/bookValidation"

export const bookRouter= express.Router();

bookRouter.post("/create", validation.createBookValidator ,bookController.createBook);

bookRouter.get("/",bookController.getBooks);

bookRouter.get("/:id", bookController.getSingleBook)

bookRouter.patch("/:id", validation.updateBookValidator,bookController.updateSingleBook);

bookRouter.delete("/:id", bookController.deleteSingleBook);
