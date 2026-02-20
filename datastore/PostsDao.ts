import type { Post } from "../types";

export interface PostsDao {
  getPosts(): Post[] | undefined;
  createPost(post: Post): void;
  getPost(id: string): Post | undefined;
  deletePost(id: string): void;
}
