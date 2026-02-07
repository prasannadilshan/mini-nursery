import axios from "axios";

export type UserCompany = {
  name?: string;
  catchPhrase?: string;
  bs?: string;
};

export type UserAddress = {
  street?: string;
  suite?: string;
  city?: string;
  zipcode?: string;
};

export type User = {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  company?: UserCompany;
  address?: UserAddress;
};

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get<User[]>(BASE_URL);
  return res.data;
};

export const getUser = async (id: number): Promise<User> => {
  const res = await axios.get<User>(`${BASE_URL}/${id}`);
  return res.data;
};
