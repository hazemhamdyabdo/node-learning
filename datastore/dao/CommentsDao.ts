import type { Comment } from "../../types.ts";

export interface CommentsDao {
  createComment(comment: Comment): Promise<void>;
  getComments(): Promise<Comment[] | undefined>;
  deleteComment(id: string): Promise<void>;
}
