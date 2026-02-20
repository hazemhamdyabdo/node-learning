import type { User } from "../types";

export interface UsersDao {
  createUser(user: User): void;
  getUserByEmail(userEmail: string): User | undefined;
  getUserByUserName(UserName: string): User | undefined;
}
