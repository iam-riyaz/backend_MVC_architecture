export interface IUser {
  name: string;
  email: string;
  password: string;
  mobile: number;
  lastUpdatedPasswordDate: Date | null;
}

export interface IUserUpdate{
    name?: string;
    email?: string;
    mobile?: number;
}


export interface IUserAuth{
  
}


export interface IUserCreate extends Omit<IUser, "lastUpdatedPasswordDate"> {}


