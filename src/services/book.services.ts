import { IBook } from "../models/book.model";
import { Book } from "../models/bookSchema";


export const createBook=(bookData:IBook)=>{

    const book = new Book({...bookData});
    return book.save();
}

export const getBooks= async ()=>{
    return await Book.find();
}

export const getSingleBook= async (_id:string)=>{

    const book = await Book.findById(_id);

    return book;
}

export const updateSingleBook= async (_id:string,data:IBook)=>{


    const book= await Book.findByIdAndUpdate(_id,data,{new:true});
     return book;

}

export const deleteSingleBook= async (_id:string)=>{


    const book =await Book.findByIdAndDelete(_id);
    return book;

}

