import express from "express";
import * as userController from "../controllers/user.controller";
import { tokenVerifier } from "../middleware/tokenVerifier";

const userRouter = express.Router();

userRouter.post("/", userController.createUser);

userRouter.get("/",tokenVerifier,userController.getUsers);

userRouter.get("/:id", userController.getSingleUser)

userRouter.patch("/:id",userController.updateSingleUser)

userRouter.delete("/:id", userController.deleteSingleUser)

userRouter.post("/login",userController.authUser)





export { userRouter };
