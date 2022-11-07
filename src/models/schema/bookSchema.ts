import mongoose, { Schema, Types } from "mongoose";
import { IBook } from "../book.model";
import { Author } from "./authorSchema";


export const bookSchema=new mongoose.Schema<IBook>({

    title:{type:String, required:true},
    author: { type: Schema.Types.ObjectId,required:true,ref: Author},
    description: { type:String,required:true},
    cover:{type:String,default:null}
},{versionKey:false});



export const Book = mongoose.model<IBook>("book",bookSchema);