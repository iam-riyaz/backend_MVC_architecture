import mongoose from "mongoose";
import { IAuthor } from "../author.model";


 const authorSchema= new mongoose.Schema<IAuthor>({
name:{type:String,required:true},
age:{type:Number, required:true},
email:{type:String, required:true},
city:{type:String}


})

export const Author= mongoose.model<IAuthor>("author", authorSchema);