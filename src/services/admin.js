import "server-only";

import pool from "@/lib/db";

export async function getAdminDashboardStats() {
  const [rows] = await pool.execute(
    `SELECT
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM users WHERE is_active = 1) AS activeUsers,
      (SELECT COUNT(*) FROM devices) AS products,
      (SELECT COUNT(*) FROM devices WHERE status = 'available') AS availableProducts,
      (SELECT COUNT(*) FROM devices WHERE status = 'reserved') AS reservedProducts,
      (SELECT COUNT(*) FROM devices WHERE status = 'donated') AS deliveredProducts,
      (SELECT COUNT(*) FROM reservations) AS reservations`
  );
  return rows[0];
}
