import "server-only";

import pool from "@/lib/db";

const DEVICE_FIELDS = `d.id, d.user_id, d.device_type, d.brand, d.model,
  d.device_condition, d.description, d.photo, d.category, d.location_city,
  d.additional_info, d.status, d.created_at, u.name AS owner_name`;

export async function createDevice(userId, product) {
  const [result] = await pool.execute(
    `INSERT INTO devices
      (user_id, device_type, device_condition, description, photo, category, location_city, additional_info, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'available')`,
    [userId, product.deviceType, product.condition, product.description, product.photo, product.category, product.city, product.additionalInfo || null]
  );
  return result.insertId;
}

export async function listAvailableDevices({ query = "", category = "", excludeUserId = null } = {}) {
  const conditions = ["d.status IN ('available','reserved','donated')", "(u.is_active = 1 OR d.user_id IS NULL)"];
  const values = [];
  if (excludeUserId) { conditions.push("d.user_id <> ?"); values.push(excludeUserId); }
  if (query) {
    conditions.push("(d.device_type LIKE ? OR d.description LIKE ? OR d.location_city LIKE ?)");
    values.push(`%${query}%`, `%${query}%`, `%${query}%`);
  }
  if (category) {
    conditions.push("d.category = ?");
    values.push(category);
  }
  const [rows] = await pool.execute(
    `SELECT ${DEVICE_FIELDS} FROM devices d
     LEFT JOIN users u ON u.id = d.user_id
     WHERE ${conditions.join(" AND ")} ORDER BY d.created_at DESC LIMIT 100`,
    values
  );
  return rows;
}

export async function listMyDevices(userId) {
  const [rows] = await pool.execute(
    `SELECT ${DEVICE_FIELDS} FROM devices d LEFT JOIN users u ON u.id = d.user_id
     WHERE d.user_id = ? ORDER BY d.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function findOwnedDevice(userId, deviceId) {
  const [rows] = await pool.execute(
    `SELECT id, device_type, device_condition, description, photo, category,
      location_city, additional_info, status
     FROM devices WHERE id = ? AND user_id = ? LIMIT 1`,
    [deviceId, userId]
  );
  return rows[0] ?? null;
}

export async function updateOwnedDevice(userId, deviceId, product) {
  const [result] = await pool.execute(
    `UPDATE devices SET device_type = ?, device_condition = ?, description = ?, photo = ?,
      category = ?, location_city = ?, additional_info = ?
     WHERE id = ? AND user_id = ? AND status IN ('available','inactive')`,
    [product.deviceType, product.condition, product.description, product.photo, product.category, product.city, product.additionalInfo || null, deviceId, userId]
  );
  return result.affectedRows > 0;
}

export async function listAdminDevices({ query = "", category = "", status = "all", ownerId = null } = {}) {
  const conditions = [];
  const values = [];
  if (query) {
    conditions.push("(d.device_type LIKE ? OR d.description LIKE ? OR u.name LIKE ? OR u.email LIKE ?)");
    values.push(...Array(4).fill(`%${query}%`));
  }
  if (category) { conditions.push("d.category = ?"); values.push(category); }
  if (ownerId) { conditions.push("d.user_id = ?"); values.push(ownerId); }
  if (["available", "reserved", "donated", "inactive"].includes(status)) {
    conditions.push("d.status = ?"); values.push(status);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await pool.execute(
    `SELECT ${DEVICE_FIELDS}, u.email AS owner_email FROM devices d
     LEFT JOIN users u ON u.id = d.user_id ${where}
     ORDER BY d.created_at DESC LIMIT 300`,
    values
  );
  return rows;
}

export async function listCategories() {
  const [rows] = await pool.execute("SELECT DISTINCT category FROM devices ORDER BY category");
  return rows.map((row) => row.category);
}

export async function updateAdminDevice(id, product) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute("SELECT status FROM devices WHERE id = ? FOR UPDATE", [id]);
    if (!rows[0]) throw new Error("Produto não encontrado.");
    const [active] = await connection.execute("SELECT id FROM reservations WHERE device_id = ? AND status IN ('pending','confirmed') FOR UPDATE", [id]);
    if (product.status === "reserved" && !active.length) throw new Error("Uma reserva válida é necessária para marcar o produto como reservado.");
    if (active.length && product.status !== "reserved") {
      const reservationStatus = product.status === "donated" ? "completed" : "cancelled";
      await connection.execute("UPDATE reservations SET status = ? WHERE device_id = ? AND status IN ('pending','confirmed')", [reservationStatus, id]);
    }
    await connection.execute(
      `UPDATE devices SET device_type = ?, device_condition = ?, description = ?, category = ?,
        location_city = ?, additional_info = ?, status = ? WHERE id = ?`,
      [product.deviceType, product.condition, product.description, product.category, product.city, product.additionalInfo || null, product.status, id]
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
