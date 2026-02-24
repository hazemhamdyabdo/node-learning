import type { CommentsDao } from "./dao/CommentsDao.ts";
import type { LikesDao } from "./dao/LikesDao.ts";
// import { MemoreyDatastore } from "./memory/db.ts";
import type { PostsDao } from "./dao/PostsDao.ts";
import type { UsersDao } from "./dao/UsersDao.ts";
import { SqlDatastore } from "./sql/index.ts";

export interface Datastore extends PostsDao, UsersDao, LikesDao, CommentsDao {}

export let db: Datastore;
export async function initDb() {
  // db = new MemoreyDatastore();
  db = await new SqlDatastore().openDb();
}
