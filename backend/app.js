import {pool} from "./config/db.js";

const result = await pool.query(
  "SELECT * FROM priorities"
);

console.log(result.rows);