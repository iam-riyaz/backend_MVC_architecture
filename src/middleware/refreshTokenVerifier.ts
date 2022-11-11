import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const refreshTokenVerifier = async (refreshToken:string) => {


  if (!refreshToken) {
    return "token not provided by Client"
  }

  if (!process.env.REFRESH_SECRET_KEY) {
    return new Error("secret key not provided by Database");
  }

  

  try {
    const refreshPayload=await jwt.verify(refreshToken, process.env.REFRESH_SECRET_KEY);
    console.log("refreshPayload", refreshPayload);
  
    return refreshPayload;
    
  } catch (err) {
    return err;
  }



     
}
  