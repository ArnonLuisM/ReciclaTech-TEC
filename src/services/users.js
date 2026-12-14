import pool from "@/lib/db";

export async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, name, password_hash, role FROM users WHERE email = ? LIMIT 1",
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
      id, name, email, role, points,
      address_street, address_number, address_complement,
      address_city, address_state, address_zipcode
    FROM users
    WHERE id = ?
    LIMIT 1`,
    [id]
  );

  return rows[0] ?? null;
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