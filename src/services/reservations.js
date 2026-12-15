import "server-only";

import pool from "@/lib/db";

export async function createReservation(userId, deviceId, purpose) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [devices] = await connection.execute(
      "SELECT id, user_id, status FROM devices WHERE id = ? FOR UPDATE",
      [deviceId]
    );
    const device = devices[0];
    if (!device) throw new Error("Produto não encontrado.");
    if (String(device.user_id) === String(userId)) throw new Error("Você não pode reservar seu próprio produto.");
    if (device.status !== "available") throw new Error("Este produto não está mais disponível.");

    const [users] = await connection.execute("SELECT id FROM users WHERE id = ? AND is_active = 1", [userId]);
    if (!users[0]) throw new Error("Sua conta não está ativa.");
    await connection.execute(
      "INSERT INTO reservations (device_id, user_id, purpose, status) VALUES (?, ?, ?, 'pending')",
      [deviceId, userId, purpose || null]
    );
    await connection.execute("UPDATE devices SET status = 'reserved' WHERE id = ? AND status = 'available'", [deviceId]);
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") throw new Error("Este produto já possui uma reserva ativa.");
    throw error;
  } finally {
    connection.release();
  }
}

export async function listMyReservations(userId) {
  const [rows] = await pool.execute(
    `SELECT r.id, r.device_id, r.user_id, r.purpose, r.status, r.created_at,
      d.device_type, d.photo, d.category, d.location_city, d.device_condition,
      d.user_id AS owner_id, u.name AS owner_name
     FROM reservations r JOIN devices d ON d.id = r.device_id
     LEFT JOIN users u ON u.id = d.user_id
     WHERE r.user_id = ? ORDER BY r.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function listReservationsForOwner(userId) {
  const [rows] = await pool.execute(
    `SELECT r.id, r.device_id, r.user_id, r.purpose, r.status, r.created_at,
      r.adopter_name, d.device_type, d.photo, requester.name AS requester_name
     FROM reservations r JOIN devices d ON d.id = r.device_id
     LEFT JOIN users requester ON requester.id = r.user_id
     WHERE d.user_id = ? ORDER BY r.created_at DESC`,
    [userId]
  );
  return rows;
}

export async function listAdminReservations({ userId = null } = {}) {
  const where = userId ? "WHERE r.user_id = ?" : "";
  const [rows] = await pool.execute(
    `SELECT r.id, r.device_id, r.user_id, r.purpose, r.status, r.created_at,
      r.adopter_name, d.device_type, requester.name AS requester_name,
      owner.name AS owner_name
     FROM reservations r JOIN devices d ON d.id = r.device_id
     LEFT JOIN users requester ON requester.id = r.user_id
     LEFT JOIN users owner ON owner.id = d.user_id
     ${where} ORDER BY r.created_at DESC LIMIT 300`,
    userId ? [userId] : []
  );
  return rows;
}

export async function changeReservationStatus(actor, reservationId, nextStatus) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT r.id, r.user_id, r.status, d.id AS device_id, d.user_id AS owner_id, d.status AS device_status
       FROM reservations r JOIN devices d ON d.id = r.device_id
       WHERE r.id = ? FOR UPDATE`,
      [reservationId]
    );
    const reservation = rows[0];
    if (!reservation) throw new Error("Reserva não encontrada.");
    const isAdmin = actor.role === "admin";
    const isOwner = String(reservation.owner_id) === String(actor.id);
    const isRequester = String(reservation.user_id) === String(actor.id);
    if (!isAdmin && !isOwner && !isRequester) throw new Error("Você não tem permissão para alterar esta reserva.");
    if (!["pending", "confirmed"].includes(reservation.status)) throw new Error("Esta reserva já foi encerrada.");

    if (nextStatus === "confirmed") {
      if (!isAdmin && !isOwner) throw new Error("Somente o anunciante pode confirmar a reserva.");
      if (reservation.status !== "pending" || reservation.device_status !== "reserved") throw new Error("Estado incompatível para confirmar a reserva.");
    } else if (nextStatus === "completed") {
      if (!isAdmin && !isOwner) throw new Error("Somente o anunciante pode concluir a entrega.");
      if (reservation.status !== "confirmed" || reservation.device_status !== "reserved") throw new Error("Confirme a reserva antes de concluir a entrega.");
    } else if (nextStatus === "cancelled") {
      if (!isAdmin && isRequester && reservation.status !== "pending") throw new Error("Uma reserva confirmada deve ser cancelada pelo anunciante.");
      if (reservation.device_status !== "reserved") throw new Error("O produto não está em estado reservado.");
    } else {
      throw new Error("Estado de reserva inválido.");
    }

    await connection.execute("UPDATE reservations SET status = ? WHERE id = ?", [nextStatus, reservationId]);
    if (nextStatus === "cancelled") {
      await connection.execute("UPDATE devices SET status = 'available' WHERE id = ? AND status = 'reserved'", [reservation.device_id]);
    } else if (nextStatus === "completed") {
      await connection.execute("UPDATE devices SET status = 'donated' WHERE id = ? AND status = 'reserved'", [reservation.device_id]);
    }
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
