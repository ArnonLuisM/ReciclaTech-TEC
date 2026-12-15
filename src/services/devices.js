import pool from "@/lib/db";

export async function getAvailableDevices() {
  const [devices] = await pool.query(
    `SELECT d.id, d.device_type, d.brand, d.model, d.device_condition,
            d.description, d.photo, d.status, d.created_at,
            u.address_city, u.address_state
       FROM devices d
       LEFT JOIN users u ON u.id = d.user_id
      WHERE d.status = 'available'
      ORDER BY d.created_at DESC`,
  );

  return devices;
}