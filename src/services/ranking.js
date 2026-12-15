import "server-only";

import pool from "@/lib/db";

export async function listRanking() {
  const [rows] = await pool.execute(
    `SELECT name, points FROM users WHERE is_active = 1
     ORDER BY points DESC, created_at ASC LIMIT 50`
  );
  return rows;
}
