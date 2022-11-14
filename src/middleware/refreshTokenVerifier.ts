import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const refreshTokenVerifier = async (refreshToken:string):Promise<jwt.JwtPayload> => {


  if (!refreshToken) {
    return new Error ("token not provided by Client")
  }

  if (!process.env.REFRESH_SECRET_KEY) {
    return new Error("secret key not provided by Database");
  }

  

 
    
    const refreshPayload=await jwt.verify(refreshToken, process.env.REFRESH_SECRET_KEY) as jwt.JwtPayload
    console.log("refreshPayload", refreshPayload);
  
    return refreshPayload;
    
  



     
}
  