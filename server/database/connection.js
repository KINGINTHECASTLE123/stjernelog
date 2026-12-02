import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("stjernelog.db");

export default db;
