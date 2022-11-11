import { controller } from "../config/controller/controller";
import { Request, response, Response } from "express";

import * as authorService from "../services/author.services";
import { request } from "http";
import { Author } from "../models/schema/authorSchema";

export const createAuthor = controller(async (req: Request, res: Response) => {
  const { name, age, email, city } = req.body;

  const author = await authorService.createAuthor({
    name,
    age,
    email,
    city,
  });

  if (!author) {
    res
      .status(400)
      .send({ success: false, status: 400, message: "you entered false data" });
  }

  res
    .status(200)
    .send({
      success: true,
      status: 200,
      message: "author created successfully",
      data: { author },
    });
});

export const getAuthors = controller(async (req: Request, res: Response) => {

  const page = parseInt((req.query.page || "1") as string) || 1;
  const pagesize = parseInt((req.query.pagesize || "5") as string) || 10;
  const skip = (page - 1) * pagesize;
  const order = (req.query.name || "asc") as "asc" | "desc" 
  const totalPages = Math.ceil((await Author.find().countDocuments()) / pagesize);




  const author = await authorService.getAuthors({page,pagesize,skip,order});

  res
    .status(200)
    .send({ success: true, status: 200, message: "success", data: { author },Total_Number_Of_Pages: totalPages, });
});

export const getSingleAuthor = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;

    const author = await authorService.getSingleAuthor(_id);

    if (!author) {
      return res
        .status(400)
        .send({
          success: false,
          status: 400,
          message: "author not found",
          data: { author },
        });
    }
    res
      .status(200)
      .send({
        success: true,
        status: 200,
        message: "author found",
        data: { author },
      });
  }
);

export const updateSingleAuthor = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const { name, age, email, city } = req.body;

    const author = await authorService.updateSingleAuthor(_id, {
      name,
      age,
      email,
      city,
    });

    if (!author) {
      return res
        .status(400)
        .send({
          success: false,
          status: 400,
          message: "author not found",
          data: { author },
        });
    }

    res
      .status(200)
      .send({
        success: true,
        status: 200,
        message: "author update successfully",
        data: { author },
      });
  }
);


export const deleteSingleAuthor= controller(
    async(req: Request, res: Response)=>{
        const _id = req.params.id;

        const author = await authorService.deleteSingleAuthor(_id);


        if(!author) {
            return res.status(400).send({success:false,status:400,message:"atuhor not found"});
        }

        res.status(200).send({success:true,status:200,message:"user deleted successfully",data:{author}});

    }
)
