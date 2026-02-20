import type { Like } from "../types.ts";

export interface LikesDao {
  createLike(like: Like): void;
}
