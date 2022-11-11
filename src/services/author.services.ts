import { Author } from "../models/schema/authorSchema";

import { IAuthor } from "../models/author.model";
import { controller } from "../config/controller/controller";



export const createAuthor=(authorData:IAuthor)=>{
    const author= new Author({...authorData});
    return author.save();
}

export const getAuthors= async ({page,pagesize,skip,order}:{pagesize:number ,page:number,skip:number,order:"asc" | "desc"})=>{

return await Author.find().sort({name:order}).skip(skip).limit(pagesize);

}

export const getSingleAuthor= async(_id:string)=>{

    const author=  Author.findById(_id);
    return author;
}

export const updateSingleAuthor = async(_id:string,data:IAuthor)=>{
    const author = Author.findByIdAndUpdate(_id,data, { new: true });
    return author;
}

export const deleteSingleAuthor= async(_id:string)=>{

    const author= Author.findByIdAndDelete(_id);
    return author;
}