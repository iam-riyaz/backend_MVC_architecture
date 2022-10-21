// import { Request, Response, NextFunction } from "express";

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { IUser } from "../models/user.model";
dotenv.config();

export function generateJwtToken(user: IUser) {
  if (!process.env.SECRET_KEY) {
    throw new Error("SECRET_KEY environment variable is not defined");
  }

  console.log(user);
  const accessToken = jwt.sign(
    { name: user.name, email: user.email },
    process.env.SECRET_KEY,
    { expiresIn: "1 hour" }
  );
  return { accessToken, expiresIn: "1d" };
}

