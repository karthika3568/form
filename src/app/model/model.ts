
export interface RegisterModel {
  id?: number;
  name: string;
  mobilenumber: string;
  email: string;
  password: string;
}

export interface LoginModel {
  email: string; 
  password: string;
}
