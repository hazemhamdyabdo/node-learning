import type { Datastore } from "../index.ts";
import type { Post, User, Like, Comment } from "../../types.ts";
import fs from "fs";
import path from "node:path";
import Database from "better-sqlite3";

export class SqlDatastore implements Datastore {
  private db!: Database.Database;

  public async openDb() {
    const dbPath = path.join(import.meta.dirname, "storage.sqlite");
    this.db = new Database(dbPath);

    this.runMigrations(this.db);

    return this;
  }

  private runMigrations(db: Database.Database) {
    const migrationsDir = path.join(import.meta.dirname, "migrations");
    const files = fs.readdirSync(migrationsDir).sort(); // sort ensures 001, 002, 003 order

    // Create a migrations tracking table if it doesn't exist
    db.exec(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      run_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

    for (const file of files) {
      if (!file.endsWith(".sql")) continue;

      // Skip if already ran
      const already = db
        .prepare("SELECT id FROM migrations WHERE name = ?")
        .get(file);
      if (already) continue;

      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf-8");
      db.exec(sql);
      db.prepare("INSERT INTO migrations (name) VALUES (?)").run(file);
      console.log(`Ran migration: ${file}`);
    }
  }

  getPosts(): Promise<Post[]> {
    throw new Error("Method not implemented.");
  }
  createPost(post: Post): Promise<void> {
    throw new Error("Method not implemented.");
  }
  getPost(id: string): Promise<Post | undefined> {
    throw new Error("Method not implemented.");
  }
  deletePost(id: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  createUser(user: User): Promise<void> {
    throw new Error("Method not implemented.");
  }
  getUserByEmail(userEmail: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }
  getUserByUserName(UserName: string): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }
  createLike(like: Like): Promise<void> {
    throw new Error("Method not implemented.");
  }
  createComment(comment: Comment): Promise<void> {
    throw new Error("Method not implemented.");
  }
  getComments(): Promise<Comment[] | undefined> {
    throw new Error("Method not implemented.");
  }
  deleteComment(id: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
}
