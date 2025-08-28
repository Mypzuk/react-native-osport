export const reducerName = 'user';

export interface IUserState {
  tokens: {
    access_token: string;
    refresh_token: string;
  }
  user_id: number;
  user: string;
  previousRouteName: null | string;
}

export interface IRegistrationState {
  login?: string | undefined;
  password?: string | undefined;
  email?: string | undefined;
  first_name?: string | undefined;
  last_name?: string | undefined;
  birth_date?: string | undefined;
  sex?: string | undefined;
  [key: string]: string | undefined;
}

export interface ILoginState {
  username: string | undefined;
  password: string | undefined;
  [key: string]: string | undefined;
}


export interface IUser {
  id: number;
  login: string;
  email: string;
  first_name: string;
  last_name: string;
  birth_date: string;
  sex: string;
  created: string;
  updated: string;
  password: string | undefined;
  weight: string;
  height: string;
}

export interface ISuccessResponse {
  message: string;
  user: IUser;
}

export interface IRegistrationErrorResponse {
  error: {
    data: {
      detail: string;
    };
    status: number;
  };
}

export interface ILoginErrorResponse {
  error: {
    data: {
      detail: string | {
        input: any
        loc: string[]
        msg: string
        type: string
        url: string
      }[];
    };
    status: number;
  };
}