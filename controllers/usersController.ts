import { db } from "../datastore/index.ts";
import type { User } from "../types.ts";
import {
  SignUpResponse,
  SignInRequest,
  SignInResponse,
  SignUpRequest,
  ExpreeHandler,
} from "../api.ts";

export const signUpHandler: ExpreeHandler<
  SignUpRequest,
  SignUpResponse
> = async (req, res) => {
  // bussnis layer
  const { email, firstName, lastName, password, userName } = req.body;

  if (!email || !firstName || !lastName || !password || !userName) {
    return res.status(400).json({
      status: "error",
      message: "All feilds are required",
    });
  }

  // if email or userName are already exist
  const isExsist =
    (await db.getUserByEmail(email)) || (await db.getUserByUserName(userName));

  if (isExsist) {
    return res.status(400).json({
      status: "error",
      message: "This User is already registered",
    });
  }

  //  db layer
  const user: User = {
    id: crypto.randomUUID(),
    email,
    firstName,
    lastName,
    password,
    userName,
  };
  db.createUser(user);
  res.send(200).json("user created  Sussccifly");
};

export const signInHandler: ExpreeHandler<
  SignInRequest,
  SignInResponse
> = async (req, res) => {
  // bussnies logic
  const { login, password } = req.body;
  // validation
  if (!login || !password) {
    return res.status(402);
  }

  const exsist =
    (await db.getUserByEmail(login)) || (await db.getUserByUserName(login));

  if (!exsist) {
    return res.status(400);
  }
  if (exsist && password !== exsist.password) {
    return res.status(400);
  }

  // db
  res.status(200).send({
    id: exsist.id,
    email: exsist.email,
    userName: exsist.userName,
    firstName: exsist.firstName,
    lastName: exsist.lastName,
  });
};
