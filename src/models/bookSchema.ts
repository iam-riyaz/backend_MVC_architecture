import mongoose from "mongoose";
import { IBook } from "./book.model";


export const bookSchema=new mongoose.Schema<IBook>({

    title:{type:String, required:true},
    writer: { type: String, required: true },
    description: { type:String,required:true},
    cover:{type:String,default:null}
},{versionKey:false});



export const Book = mongoose.model<IBook>("book_crud",bookSchema);