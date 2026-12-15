import pool from "@/lib/db";

export async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, name, password_hash, role, is_active FROM users WHERE email = ? LIMIT 1",
    [email]
  );
  return rows[0] ?? null;
}

export async function createUser({
  name, email, passwordHash,
  street, number, complement, city, state, zipcode,
}) {
  const [result] = await pool.execute(
    `INSERT INTO users
        (name, email, password_hash, role,
        address_street, address_number, address_complement,
        address_city, address_state, address_zipcode)
        VALUES (?, ?, ?, 'user', ?, ?, ?, ?, ?, ?)`,
    [name, email, passwordHash, street, number, complement ?? null, city, state, zipcode]
  );
  return result.insertId;
}

export async function findUserById(id) {
  const [rows] = await pool.execute(
    `SELECT
      id, name, email, role, points, is_active,
      address_street, address_number, address_complement,
      address_city, address_state, address_zipcode
    FROM users
    WHERE id = ?
    LIMIT 1`,
    [id]
  );

  return rows[0] ?? null;
}

export async function findUserForAccountClosure(id) {
  const [rows] = await pool.execute("SELECT id, role, password_hash FROM users WHERE id = ? LIMIT 1", [id]);
  return rows[0] ?? null;
}

export async function anonymizeUserAccount(id, replacementPasswordHash) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [users] = await connection.execute("SELECT id, role FROM users WHERE id = ? FOR UPDATE", [id]);
    if (!users[0] || users[0].role === "admin") throw new Error("Esta conta não pode ser encerrada por este fluxo.");

    await connection.execute(
      "UPDATE devices d JOIN reservations r ON r.device_id = d.id SET d.status = 'available' WHERE r.user_id = ? AND d.user_id <> ? AND d.status = 'reserved' AND r.status IN ('pending','confirmed')",
      [id, id]
    );
    await connection.execute("UPDATE reservations SET status = 'cancelled', adopter_name = 'Conta encerrada', purpose = NULL, user_id = NULL WHERE user_id = ? AND status IN ('pending','confirmed')", [id]);
    await connection.execute("UPDATE reservations SET adopter_name = 'Conta encerrada', purpose = NULL, user_id = NULL WHERE user_id = ?", [id]);
    await connection.execute(
      "UPDATE reservations r JOIN devices d ON d.id = r.device_id SET r.status = 'cancelled' WHERE d.user_id = ? AND r.status IN ('pending','confirmed')",
      [id]
    );
    await connection.execute("UPDATE devices SET status = 'inactive' WHERE user_id = ? AND status IN ('available','reserved')", [id]);
    await connection.execute(
      "UPDATE donations dn JOIN devices d ON d.id = dn.device_id SET dn.donor_name = NULL, dn.donor_email = NULL, dn.pickup_address = NULL WHERE d.user_id = ?",
      [id]
    );
    await connection.execute(
      `UPDATE users SET name = 'Conta encerrada', email = ?, password_hash = ?, role = 'user', is_active = 0,
        address_street = NULL, address_number = NULL, address_complement = NULL,
        address_city = NULL, address_state = NULL, address_zipcode = NULL
       WHERE id = ?`,
      [`encerrada-${id}@conta.invalid`, replacementPasswordHash, id]
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function findPublicUserById(id) {
  const [rows] = await pool.execute(
    "SELECT id, name, role, is_active FROM users WHERE id = ? LIMIT 1",
    [id]
  );
  return rows[0] ?? null;
}

export async function listAdminUsers({ query = "", status = "all" } = {}) {
  const conditions = [];
  const values = [];
  if (query) {
    conditions.push("(u.name LIKE ? OR u.email LIKE ?)");
    values.push(`%${query}%`, `%${query}%`);
  }
  if (status === "active" || status === "inactive") {
    conditions.push("u.is_active = ?");
    values.push(status === "active" ? 1 : 0);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await pool.execute(
    `SELECT u.id, u.name, u.email, u.role, u.is_active, u.created_at,
      (SELECT COUNT(*) FROM devices d WHERE d.user_id = u.id) AS product_count,
      (SELECT COUNT(*) FROM reservations r WHERE r.user_id = u.id) AS reservation_count
     FROM users u ${where} ORDER BY u.created_at DESC LIMIT 200`,
    values
  );
  return rows;
}

export async function setUserActive(id, active) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [users] = await connection.execute("SELECT role FROM users WHERE id = ? FOR UPDATE", [id]);
    if (!users[0] || users[0].role === "admin") {
      await connection.rollback();
      return;
    }
    if (!active) {
      await connection.execute(
        "UPDATE devices d JOIN reservations r ON r.device_id = d.id SET d.status = 'available' WHERE r.user_id = ? AND d.user_id <> ? AND d.status = 'reserved' AND r.status IN ('pending','confirmed')",
        [id, id]
      );
      await connection.execute("UPDATE reservations SET status = 'cancelled' WHERE user_id = ? AND status IN ('pending','confirmed')", [id]);
      await connection.execute(
        "UPDATE reservations r JOIN devices d ON d.id = r.device_id SET r.status = 'cancelled' WHERE d.user_id = ? AND r.status IN ('pending','confirmed')",
        [id]
      );
      await connection.execute("UPDATE devices SET status = 'inactive' WHERE user_id = ?", [id]);
    }
    await connection.execute("UPDATE users SET is_active = ? WHERE id = ?", [active ? 1 : 0, id]);
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function updateUserProfile(id, {
  name, street, number, complement, city, state, zipcode,
}) {
  await pool.execute(
    `UPDATE users SET
      name = ?,
      address_street = ?,
      address_number = ?,
      address_complement = ?,
      address_city = ?,
      address_state = ?,
      address_zipcode = ?
    WHERE id = ?`,
    [name, street, number, complement ?? null, city, state, zipcode, id]
  );
}
