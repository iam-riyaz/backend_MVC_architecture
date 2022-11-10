import { IBook } from "../models/book.model";
import { Book } from "../models/schema/bookSchema";


export const createBook=async(bookData:IBook)=>{

    let book = await new Book({...bookData});
    
    book=await book.populate("author")
    return book.save();
}

export const getBooks= async (pagesize:number ,page:number,skip:number)=>{

    
    return await Book.find().skip(skip).limit(pagesize);
}

export const getSingleBook= async (_id:string)=>{

    const book = await Book.findById(_id).populate("author");

    return book;
}

export const updateSingleBook= async (_id:string,data:IBook)=>{


    const book= await Book.findByIdAndUpdate(_id,data,{new:true}).populate("author");
     return book;

}

export const deleteSingleBook= async (_id:string)=>{


    const book =await Book.findByIdAndDelete(_id).populate("author");
    return book;

}

