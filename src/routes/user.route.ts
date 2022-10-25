import express from "express";
import * as userController from "../controllers/user.controller";
import { tokenVerifier } from "../middleware/tokenVerifier";

const userRouter = express.Router();

userRouter.post("/signup", userController.createUser);

userRouter.get("/",tokenVerifier,userController.getUsers);

userRouter.get("/:id", userController.getSingleUser)

userRouter.patch("/:id/update",userController.updateSingleUser)

userRouter.delete("/:id/delete", userController.deleteSingleUser)

userRouter.post("/login",userController.login)





export { userRouter };
