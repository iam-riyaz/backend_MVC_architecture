import exp from "constants";
import { IUserCreate, IUserUpdate } from "../models/user.model";
import { User } from "../models/schema/userSchema";

export const createUser = (userData: IUserCreate) => {
  const user = new User({ ...userData });
  return user.save();
};

export const getUsers = async()=>{

 return await User.find();
} 

export const getSingleUser = async (_id: string) => {
  const user = await User.findById(_id);
  
  return user;
};

export const updateSingleUser = async (_id: string, data: IUserUpdate) => {
  const user =  await User.findByIdAndUpdate(_id, data, { new: true });

  return user;
};

export const deleteSingleUser = async (_id: string) => {
    const user = await User.findByIdAndDelete(_id);
    
    return user;
}

export const findUserByEmail= async(email:string)=>{

  const user = await User.findOne({email})
  return user;

}
