export interface User {
  id: number;
  email: string;
  name?: string;
  age?: number;
  passwordHash: string;
}

export const datas: User[] = [
  {
    id: 1,
    email: "henry@gmail.com",
    name: "Henry",
    age: 23,
    passwordHash: "123",
  },
  {
    id: 2,
    email: "heart@gmail.com",
    name: "Heart",
    age: 15,
    passwordHash: "123",
  },
  {
    id: 3,
    email: "harry@gmail.com",
    name: "Harry",
    age: 17,
    passwordHash: "123",
  },
];
