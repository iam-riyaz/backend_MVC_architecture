import { Response, Request } from "express";
import { controller } from "../config/controller/controller";
import * as userService from "../services/user.services";
import bcrypt from "bcryptjs";
import { generateJwtToken } from "../utils/generateJwtToken";
import { transporter } from "../config/mail";
import { constants } from "buffer";
import { type } from "os";
import path from "path";
import { mailSenderFunction } from "../utils/mailers/mail";

export const createUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password, mobile } = req.body;

    const user = await userService.createUser({
      name,
      email,
      password,
      mobile,
    });

    mailSenderFunction();

    
    
    res.status(200).send({success:true,status:200, message:"Created Successfully", data: {user} });
  }
);

export const getUsers = controller(
  async (req: Request, res: Response): Promise<void> => {
    const users = await userService.getUsers();

    res
      .status(200)
      .send({ success: true, status: 200, message: "Success", data: {users} });
  }
);

export const getSingleUser = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const user = await userService.getSingleUser(_id);

    if(!user){
      return res.status(400).send({staus:400,message: 'User not found',validationErrors:"user does not exist"})
    }

    res.status(200).send({success:true, status:200, message:"success",data:{user}});
  }
);

export const updateSingleUser = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const { name, email, mobile } = req.body;
    const user = await userService.updateSingleUser(_id, {
      name,
      email,
      mobile,
    });

    if(!user){
      return res.status(400).send({staus:400,message: 'User not found to update',validationErrors:"user does not exist"})
    }

    res.status(200).send({success:true, status:200,message:"Updated Successfully",data:{user}});
  }
);

export const deleteSingleUser = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const user = await userService.deleteSingleUser(_id);

    if(!user){
      return res.status(400).send({staus:400,message: 'User not found to delete',validationErrors:"user does not exist"})
    }

    res.status(200).send({success:true, status:200,message:"Deleted Successfully",data:{user}});
  }
);

export const login = controller(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await userService.findUserByEmail(email);
  if (!user) {
    return res.status(400).send("email is not registered");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).send("password is not matched");
  }

  const token = generateJwtToken(user);
  res.status(200).send({success:true, status:200,message:"Login Successfully",data:{user,token}});
});
