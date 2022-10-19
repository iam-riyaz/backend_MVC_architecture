import { Response, Request } from "express";
import { controller } from "../config/controller/controller";
import * as userService from "../services/user.services";
import bcrypt from "bcryptjs";
import { generateJwtToken } from "../middleware/authJwt";

export const createUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password, mobile } = req.body;

    const user = await userService.createUser({
      name,
      email,
      password,
      mobile,
    });
    res.status(200).send({ user });
  }
);

export const getUsers = controller(
  async (req: Request, res: Response): Promise<void> => {
    const users = await userService.getUsers();

    res.status(200).send(users);
  }
);

export const getSingleUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const _id = req.params.id;
    const user = await userService.getSingleUser(_id);

    res.status(200).send(user);
  }
);

export const updateSingleUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const _id = req.params.id;
    const { name, email, mobile } = req.body;
    const user = await userService.updateSingleUser(_id, {
      name,
      email,
      mobile,
    });

    res.status(200).send(user);
  }
);

export const deleteSingleUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const _id = req.params.id;
    const user = await userService.deleteSingleUser(_id);

    res.status(200).send(user);
  }
);

export const authUser = controller(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await userService.findUserByEmail(email);
  if (!user) {
    return res.status(400).send("email is not registered");
  }

const match= await bcrypt.compare(password, user.password)
if(!match){
  return res.status(400).send("password is not matched");
  
}
   


    
    

  const token = generateJwtToken(user);
  res.status(200).send({ user, token });
});
