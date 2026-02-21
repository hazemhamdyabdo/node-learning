import type { Datastore } from "../index.ts";
import type { Post, User, Like, Comment } from "../../types.ts";

export class MemoreyDatastore implements Datastore {
  private posts: Post[] = [];
  private users: User[] = [];
  private likes: Like[] = [];
  private comments: Comment[] = [];

  // posts
  async getPosts(): Promise<Post[]> {
    try {
      return this.posts;
    } catch (error) {
      return Promise.reject(error);
    }
  }
  async createPost(post: Post): Promise<void> {
    this.posts.push(post);
  }
  async getPost(id: string): Promise<Post | undefined> {
    const postId = this.posts.find((p) => p.id === id);
    if (postId) {
      return postId;
    }
  }
  async deletePost(id: string): Promise<void> {
    const postInx = this.posts.findIndex((p) => p.id === id);
    if (postInx > -1) {
      this.posts.splice(postInx, 1);
    }
  }

  // users
  async getUserByEmail(userEmail: string): Promise<User | undefined> {
    const user = this.users.find((u) => u.email === userEmail);
    if (user) {
      return user;
    }
  }
  async getUserByUserName(UserName: string): Promise<User | undefined> {
    const user = this.users.find((u) => u.email === UserName);
    if (user) {
      return user;
    }
  }
  async createUser(user: User): Promise<void> {
    this.users.push(user);
  }

  // likes
  async createLike(like: Like): Promise<void> {
    this.likes.push(like);
  }

  // comments
  async createComment(comment: Comment): Promise<void> {
    this.comments.push(comment);
  }
  async getComments(): Promise<Comment[] | undefined> {
    return this.comments;
  }
  async deleteComment(id: string): Promise<void> {
    const commentInx = this.comments.findIndex((c) => c.id === id);
    if (commentInx > -1) {
      this.comments.splice(commentInx, 1);
    }
  }
}
