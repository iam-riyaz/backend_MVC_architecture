import { controller } from "../config/controller/controller";
import { Request, Response } from "express";
import * as fs from "fs";

import * as bookService from "../services/book.services";
import exp from "constants";
import { fstat } from "fs";
import path from "path";
import { callbackify } from "util";
import { ensureDirectory } from "../utils/ensureDirectory";
import { UPLOAD_DIRECTORY } from "../constants/uploadDirectory";
import { Book } from "../models/schema/bookSchema";

export const createBook = controller(async (req: Request, res: Response) => {
  const { title, author, description } = req.body;

  const book = await bookService.createBook({
    title,
    author,
    description,
  });

  // renaming the saved file name with new created objectID

  const oldpath = req.file?.path;
  const extension = req.file?.filename.split(".")[1];

  const newpath =
    path.join(__dirname, `../../public/${book._id}`) + "." + extension;

  if (!oldpath) {
    return;
  }

  fs.renameSync(oldpath, newpath);

  book.cover = `${book._id}.${extension}`;
  await book.save();

  console.log(req.body, req.file);

  res.status(200).send({
    success: true,
    status: 200,
    message: "book created successfully.",
    data: { book },
  });
});

export const getBooks = controller(async (req: Request, res: Response) => {

  const page = parseInt((req.query.page || "1") as string) || 1;
  const pagesize = parseInt((req.query.pagesize || "5") as string) || 10;
  const skip = (page - 1) * pagesize;
  const order = (req.query.title || "asc") as "asc" | "desc" 
  const totalPages = Math.ceil((await Book.find().countDocuments()) / pagesize);
  
  console.log("book")
  console.log("pagesize: " + pagesize, "skip: "+skip )


  const books = await bookService.getBooks({pagesize, page, skip,order});



  res
    .status(200)
    .send({
      success: true,
      status: 200,
      message: "success",
      data: { books },
      Total_Number_Of_Pages: totalPages,
    });
});

export const getSingleBook = controller(async (req: Request, res: Response) => {
  const _id = req.params.id;
  const book = await bookService.getSingleBook(_id);

  if (!book) {
    return res.status(400).send({ status: 400, message: "book not found" });
  }
  res.send({ success: true, status: 200, message: "success", data: { book } });
});

export const updateSingleBook = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const { title, author, description } = req.body;

    const book = await bookService.updateSingleBook(_id, {
      title,
      author,
      description,
    });

    if (!book) {
      return res.status(400).send({ status: 400, message: "book not found" });
    }

    // renaming the saved file name with new created objectID

    const oldpath = req.file?.path;
    const extension = req.file?.filename.split(".")[1];
    const newpath =
      path.join(__dirname, `../uploads/${book._id}`) + "." + extension;

    if (!oldpath) {
      return;
    }

    fs.renameSync(oldpath, newpath);

    book.cover = `${book._id}.${extension}`;
    await book.save();

    res.status(200).send({
      success: true,
      status: 200,
      message: "book data uspdated successfully",
      data: { book },
    });
  }
);

export const deleteSingleBook = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const book = await bookService.deleteSingleBook(_id);

    if (!book) {
      return res.status(400).send({ status: 400, message: "book not found" });
    }
    res.status(200).send({
      success: true,
      status: 200,
      message: "book deletd successfully",
      data: { book },
    });
  }
);
