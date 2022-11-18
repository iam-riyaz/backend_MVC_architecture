
import { IBook } from "../models/book.model";
import { Book } from "../models/schema/bookSchema";


export const createBook=async(bookData:IBook)=>{

    let book =  new Book({...bookData});
    
    book=await book.populate("author")
    return book.save();
}

export const getBooks= async ({pagesize, page, skip,order}:{pagesize:number ,page:number,skip:number,order:"asc" | "desc"})=>{

    // let sortedBooks= await
    return  Book.find().sort({title:order}).skip(skip).limit(pagesize);
}

export const getSingleBook= async (_id:string)=>{

    const book =  Book.findById(_id).populate("author");

    return book;
}

export const updateSingleBook= async (_id:string,data:IBook)=>{


    const book=  Book.findByIdAndUpdate(_id,data,{new:true}).populate("author");
     return book;

}

export const deleteSingleBook= async (_id:string)=>{


    const book = Book.findByIdAndDelete(_id).populate("author");
    return book;

}

