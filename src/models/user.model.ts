export interface IUser {
  name: string;
  email: string;
  password: string;
  mobile: string;
  lastUpdatedPasswordDate: Date | null;
}

export interface IUserUpdate{
    name?: string;
    email?: string;
    mobile?: string;
}





export interface IUserCreate extends Omit<IUser, "lastUpdatedPasswordDate"> {}


