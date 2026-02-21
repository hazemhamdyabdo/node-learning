import { db } from "../datastore/index.ts";
import type { Post } from "../types.ts";
import type {
  CreatePostRequest,
  CreatePostResponse,
  ExpreeHandler,
  ListPostsResponse,
  ListPostsRequest,
} from "../api.ts";

export const listPosts: ExpreeHandler<
  ListPostsRequest,
  ListPostsResponse
> = async (req, res) => {
  res.send({
    posts: await db.getPosts(),
  });
};

export const createPost: ExpreeHandler<
  CreatePostRequest,
  CreatePostResponse
> = (req, res) => {
  // send data

  const postBody = req.body;
  if (!postBody || !postBody.title || !postBody.url || !postBody.userId) {
    // add more validation
    res.status(400).json({
      status: "error",
      message: "Request body is required and must be a JSON object.",
    });
    return;
  }

  const post: Post = {
    title: postBody.title,
    url: postBody.url,
    userId: postBody.userId,
    id: crypto.randomUUID(),
    postedAt: Date.now().toLocaleString("en-GB"),
  };

  db.createPost(post);

  // whitout this the request will never finish
  res.sendStatus(200);
};
