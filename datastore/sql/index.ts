import type { Datastore } from "../index.ts";
import type { Post, User, Like, Comment } from "../../types.ts";
import fs from "fs";
import path from "node:path";
import Database from "better-sqlite3";

export class SqlDatastore implements Datastore {
  private db!: Database.Database;

  public openDb() {
    const dbPath = path.join(import.meta.dirname, "storage.sqlite");
    this.db = new Database(dbPath);

    this.db.pragma("foreign_keys = ON");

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
    const rows = this.db.prepare("SELECT * FROM posts").all() as Post[];
    return Promise.resolve(rows);
  }
  async createPost(post: Post): Promise<void> {
    const stmt = this.db.prepare("INSERT INTO posts VALUES (?,?,?,?,?)");
    stmt.run(post.id, post.title, post.url, post.userId, post.postedAt);
  }
  getPost(id: string): Promise<Post | undefined> {
    throw new Error("Method not implemented.");
  }
  deletePost(id: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  createUser(user: User): Promise<void> {
    const stmt = this.db.prepare("INSERT INTO users VALUES (?,?,?,?,?,?)");
    stmt.run(
      user.id,
      user.firstName,
      user.lastName,
      user.userName,
      user.email,
      user.password,
    );

    return Promise.resolve();
  }
  getUserByEmail(userEmail: string): Promise<User | undefined> {
    const user = this.db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(userEmail) as User;

    return Promise.resolve(user);
  }
  getUserByUserName(UserName: string): Promise<User | undefined> {
    const user = this.db
      .prepare("SELECT * FROM users WHERE userName = ?")
      .get(UserName) as User;

    return Promise.resolve(user);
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
