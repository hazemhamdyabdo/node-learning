import type { RequestHandler } from "express";
import type { Post } from "./types";

// shared
export type ExpreeHandler<Req, Res> = RequestHandler<
  string,
  Partial<Res>,
  Partial<Req>,
  any
>;

// posts APIs
export type CreatePostRequest = Pick<Post, "title" | "url" | "userId">;
export interface CreatePostResponse {}

export interface ListPostsResponse {
  posts: Post[];
}
export interface ListPostsRequest {}

// comments APIs

// users APIs

// likes APIs
