import type { Comment } from "../types.ts";

export interface CommentsDao {
  createComment(comment: Comment): void;
  getComments(): Comment[] | undefined;
  deleteComment(id: string): void;
}
