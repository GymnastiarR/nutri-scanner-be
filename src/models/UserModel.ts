import { v4 as uuidv4 } from "uuid";

export class UserModel {
  id: string;
  name: string;
  email: string;
  password: string;

  constructor(id: string, name: string, email: string, password: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static create(name: string, email: string, password: string) {
    const id = uuidv4();
    return new UserModel(id, name, email, password);
  }
}
