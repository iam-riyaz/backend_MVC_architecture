import mongoose from "mongoose";
import { IUser } from "./user.model";
import bcrypt from "bcryptjs";
import { NextFunction } from "express";

export const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    mobile: { type: Number, required: true },
    lastUpdatedPasswordDate: { type: Date, default: null }
});

userSchema.methods.toJSON = function (this){
    
    const user= this.toObject();
    delete user.password;
    return user;
    
}

userSchema.pre("save", function(next){
    var salt=bcrypt.genSaltSync(10);
    if(this.password && this.isModified("password"))
{
     this.password=bcrypt.hashSync(this.password, salt);
}
next()
})


export const User = mongoose.model<IUser>("ts_crud", userSchema);


