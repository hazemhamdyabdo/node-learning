import type { CommentsDao } from "./CommentsDao.ts";
import type { LikesDao } from "./LikesDao.ts";
import { MemoreyDatastore } from "./memory/db.ts";
import type { PostsDao } from "./PostsDao.ts";
import type { UsersDao } from "./UsersDao.ts";

export interface Datastore extends PostsDao, UsersDao, LikesDao, CommentsDao {}

export const db = new MemoreyDatastore();
