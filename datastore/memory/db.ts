import type { Datastore } from "../index.ts";
import type { Post, User, Like, Comment } from "../../types.ts";

export class MemoreyDatastore implements Datastore {
  private posts: Post[] = [];
  private users: User[] = [];
  private likes: Like[] = [];
  private comments: Comment[] = [];

  // posts
  getPosts(): Post[] | undefined {
    return this.posts;
  }
  createPost(post: Post): void {
    this.posts.push(post);
  }
  getPost(id: string): Post | undefined {
    const postId = this.posts.find((p) => p.id === id);
    if (postId) {
      return postId;
    }
  }
  deletePost(id: string): void {
    const postInx = this.posts.findIndex((p) => p.id === id);
    if (postInx > -1) {
      this.posts.splice(postInx, 1);
    }
  }

  // users
  getUserByEmail(userEmail: string): User | undefined {
    const user = this.users.find((u) => u.email === userEmail);
    if (user) {
      return user;
    }
  }
  getUserByUserName(UserName: string): User | undefined {
    const user = this.users.find((u) => u.email === UserName);
    if (user) {
      return user;
    }
  }
  createUser(user: User): void {
    this.users.push(user);
  }

  // likes
  createLike(like: Like): void {
    this.likes.push(like);
  }

  // comments
  createComment(comment: Comment): void {
    this.comments.push(comment);
  }
  getComments(): Comment[] | undefined {
    return this.comments;
  }
  deleteComment(id: string): void {
    const commentInx = this.comments.findIndex((c) => c.id === id);
    if (commentInx > -1) {
      this.comments.splice(commentInx, 1);
    }
  }
}
