import express, { type ErrorRequestHandler } from "express";
import { createPost, listPosts } from "./controllers/postsController.ts";
import { signInHandler, signUpHandler } from "./controllers/usersController.ts";
import { initDb } from "./datastore/index.ts";

(async () => {
  await initDb();
  const app = express();

  // this to make express handle json data
  app.use(express.json());

  // here to get data
  app.get("/posts", listPosts);

  // here to send data
  app.post("/posts", createPost);

  app.post("/signUp", signUpHandler);
  app.post("/signIn", signInHandler);

  // middleware
  const requestHandler: express.RequestHandler = (req, res, next) => {
    console.log(
      "this is reqquest path",
      req.path,
      "and request method",
      req.method,
    );
    next();
  };

  // gloable handle error
  const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
    console.log("This the Error", error);
    return res
      .status(500)
      .send("Opps there are uncaught error please contact us ASAP");
  };

  app.use(requestHandler).use(errorHandler);

  // start server
  app.listen(8000);
})();
