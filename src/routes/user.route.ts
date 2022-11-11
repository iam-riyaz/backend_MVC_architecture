import { celebrate, Joi, Segments } from "celebrate";
import express from "express";
import * as userController from "../controllers/user.controller";
import { fileUploadMiddleware } from "../middleware/fileUpload";
import { refreshTokenVerifier } from "../middleware/refreshTokenVerifier";
import { tokenVerifier } from "../middleware/tokenVerifier";
import * as validation from "../middleware/validation/userValidation";

const userRouter = express.Router();

userRouter.post(
  "/signup",
  validation.createUserValidator,
  userController.createUser
);

userRouter.post("/login", userController.login); 

userRouter.post("/refreshtoken" ,userController.refreshToken)

userRouter.get("/",tokenVerifier, userController.getUsers);

userRouter.get("/:id", tokenVerifier, userController.getSingleUser);

userRouter.patch("/:id",validation.updateUserValidator, userController.updateSingleUser);

userRouter.delete("/:id", userController.deleteSingleUser);


export { userRouter };
