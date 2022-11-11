import { Response, Request } from "express";
import { controller } from "../config/controller/controller";
import * as userService from "../services/user.services";
import bcrypt from "bcryptjs";
import { generateJwtToken, generateRefreshJwtToken } from "../utils/generateJwtToken";
import { transporter } from "../config/mail";
import { constants } from "buffer";
import { type } from "os";
import path from "path";
import { mailSenderFunction } from "../utils/mailers/mail";
import { mailOptionsSenderType } from "../utils/mailers/mail";
import { User } from "../models/schema/userSchema";
import { refreshTokenVerifier } from "../middleware/refreshTokenVerifier";

export const createUser = controller(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password, mobile } = req.body;

    const user = await userService.createUser({
      name,
      email,
      password,
      mobile,
    });

    const mailOptionsSender = {
      to: email,
      subject: `USER created successfully and your password is: ${password}`,
      alternatives: {
        contentType: "text/html",
        path: path.join(__dirname, "../utils/mailers/user.mail.html"),
      },
    };

    console.log(email);
    mailSenderFunction(mailOptionsSender);

    res
      .status(200)
      .send({
        success: true,
        status: 200,
        message: "Created Successfully",
        data: { user },
      });
  }
);

export const getUsers = controller(async (req: Request, res: Response) => {
  const page = parseInt((req.query.page || "1") as string) || 1;
  const pagesize = parseInt((req.query.pagesize || "5") as string);
  const skip = (page - 1) * pagesize;
  const order = (req.query.name || "asc") as "asc" | "desc";

  const totalPages = Math.ceil((await User.find().countDocuments()) / pagesize);

  console.log("user");
  console.log("pagesize: " + pagesize, "skip: " + skip);

  const users = await userService.getUsers({ skip, pagesize, order });

  res
    .status(200)
    .send({
      success: true,
      status: 200,
      message: "Success",
      data: { users },
      Total_Number_Of_Pages: totalPages,
    });
});

export const getSingleUser = controller(async (req: Request, res: Response) => {
  const _id = req.params.id;
  const user = await userService.getSingleUser(_id);

  if (!user) {
    return res
      .status(400)
      .send({
        staus: 400,
        message: "User not found",
        validationErrors: "user does not exist",
      });
  }

  res
    .status(200)
    .send({ success: true, status: 200, message: "success", data: { user } });
});

export const updateSingleUser = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const { name, email, mobile } = req.body;
    const user = await userService.updateSingleUser(_id, {
      name,
      email,
      mobile,
    });

    if (!user) {
      return res
        .status(400)
        .send({
          staus: 400,
          message: "User not found to update",
          validationErrors: "user does not exist",
        });
    }

    res
      .status(200)
      .send({
        success: true,
        status: 200,
        message: "Updated Successfully",
        data: { user },
      });
  }
);

export const deleteSingleUser = controller(
  async (req: Request, res: Response) => {
    const _id = req.params.id;
    const user = await userService.deleteSingleUser(_id);

    if (!user) {
      return res
        .status(400)
        .send({
          staus: 400,
          message: "User not found to delete",
          validationErrors: "user does not exist",
        });
    }

    res
      .status(200)
      .send({
        success: true,
        status: 200,
        message: "Deleted Successfully",
        data: { user },
      });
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
  const refreshToken= generateRefreshJwtToken(user)
  res
    .status(200)
    .send({
      success: true,
      status: 200,
      message: "Login Successfully",
      data: { user, token,refreshToken },
    });
});

export const refreshToken= controller(async (req: Request, res: Response)=>{

const {refreshToken} =req.body

if(!refreshToken)
{
  return " refreshToken not found"
}
const refreshPayload= await refreshTokenVerifier(refreshToken)


// ------------------------------------------------
const { email, password } = req.body;
const user = await userService.findUserByEmail(email);
if (!user) {
  return res.status(400).send("email is not registered");
}

// const match = await bcrypt.compare(password, user.password);
// if (!match) {
//   return res.status(400).send("password is not matched");
// }

const token = generateJwtToken(user);
const refreshTokenNew= generateRefreshJwtToken(user)
res
  .status(200)
  .send({
    success: true,
    status: 200,
    message: "Login Successfully",
    data: { user, token,refreshTokenNew },
  });





// if(!refreshToken) {return "refreshToken not found"}

// //  const options=await refreshTokenVerifier(refreshToken)

//  console.log("payload: ")

})
