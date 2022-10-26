import express from "express";
import * as userController from "../controllers/user.controller";
import { tokenVerifier } from "../middleware/tokenVerifier";

const userRouter = express.Router();

userRouter.post("/signup", userController.createUser);

userRouter.get("/",tokenVerifier,userController.getUsers);

userRouter.get("/:id",tokenVerifier, userController.getSingleUser)

userRouter.patch("/:id",userController.updateSingleUser)

userRouter.delete("/:id", userController.deleteSingleUser)

userRouter.post("/login",userController.login)





export { userRouter };
