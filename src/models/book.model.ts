import { Types } from "mongoose";



export interface IBook {
    title:string;
    author:Types.ObjectId;
    description:string;
    cover?:string;
}