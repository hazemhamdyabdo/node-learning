import type { CommentsDao } from "./dao/CommentsDao.ts";
import type { LikesDao } from "./dao/LikesDao.ts";
import { MemoreyDatastore } from "./memory/db.ts";
import type { PostsDao } from "./dao/PostsDao.ts";
import type { UsersDao } from "./dao/UsersDao.ts";

export interface Datastore extends PostsDao, UsersDao, LikesDao, CommentsDao {}

export const db = new MemoreyDatastore();
