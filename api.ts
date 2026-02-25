import type { RequestHandler } from "express";
import type { Post, User } from "./types.ts";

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

// users APIs
export type SignUpRequest = Pick<
  User,
  "email" | "firstName" | "lastName" | "password" | "userName"
>;

export type SignUpResponse = {};

export interface SignInRequest {
  login: string;
  password: string;
}

export type SignInResponse = Pick<
  User,
  "email" | "firstName" | "lastName" | "userName" | "id"
>;

// comments APIs

// likes APIs
