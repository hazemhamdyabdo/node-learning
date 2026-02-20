import express from "express";
import type { Post } from "./types.ts";
import { db } from "./datastore/index.ts";

const app = express();

// this to make express handle json data
app.use(express.json());

const requestHandler: express.RequestHandler = (req, res, next) => {
  console.log(`this is req ${req.method} - and this is res ${req.path}`);
  next();
};

app.use(requestHandler);

// here to get data
app.get("/posts", (req, res) => {
  res.send({
    posts: db.getPosts(),
  });
});

// here to send data
app.post("/posts", (req, res) => {
  // send data

  const postBody = req.body as Post;
  db.createPost(postBody);

  // whitout this the request will never finish
  res.sendStatus(200);
});

// start server
app.listen(8000);
