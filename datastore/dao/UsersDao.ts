import type { User } from "../../types";

export interface UsersDao {
  createUser(user: User): Promise<void>;
  getUserByEmail(userEmail: string): Promise<User | undefined>;
  getUserByUserName(UserName: string): Promise<User | undefined>;
}
