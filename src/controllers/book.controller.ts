import { controller } from "../config/controller/controller";
import { Request, Response } from "express";

import * as bookService from "../services/book.services";
import exp from "constants";

export const createBook = controller(async (req: Request, res: Response) => {
  const { title, writer, description } = req.body;
  

  
  const book = await bookService.createBook({
    title,
    writer,
    description
  });

  if(req.file!==undefined){
   
    book.cover = req.file.filename
  }

  console.log(req.body,req.file)


  res
    .status(200)
    .send({
      success: true,
      status: 200,
      message: "book created successfully.",
      data: { book },
    });
});

export const getBooks = controller(async (req: Request, res: Response) => {
  const books = await bookService.getBooks();
  res
    .status(200)
    .send({ success: true, status: 200, message: "success", data: { books } });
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
    const { title, writer, description } = req.body;
    // const bookData={title,writer,description}
    const book = await bookService.updateSingleBook(_id, {
      title,
      writer,
      description
    });

    if(req.file!==undefined && book!==null){
   
      book.cover = req.file.filename
    }

    if(!book){
        return res.status(400).send({status:400, message:"book not found"})
    }
    res.status(200).send({success:true,status:200, message:"book data uspdated successfully",data:{book}})
  }
);

export const deleteSingleBook= controller(
    async (req: Request,res: Response)=>{
        const _id=req.params.id;
        const book= await bookService.deleteSingleBook(_id);

        if(!book){
            return res.status(400).send({status:400, message:"book not found"})
        }
        res.status(200).send({success:true,status:200,message:"book deletd successfully",data:{book}})

    }
)
