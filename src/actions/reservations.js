"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getActionUser } from "@/lib/authorization";
import { changeReservationStatus, createReservation } from "@/services/reservations";
import { reservationSchema } from "@/validations/reservation";

export async function requestReservation(_previousState, formData) {
  const user = await getActionUser();
  if (!user) return { message: "Entre na sua conta para reservar um produto." };
  const parsed = reservationSchema.safeParse({
    deviceId: formData.get("deviceId"),
    purpose: formData.get("purpose"),
  });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors };
  try {
    await createReservation(user.id, parsed.data.deviceId, parsed.data.purpose);
  } catch (error) {
    return { message: error.message || "Não foi possível reservar este produto." };
  }
  revalidatePath("/adote");
  revalidatePath("/perfil/produtos");
  return { success: true, message: "Reserva solicitada. O produto ficará reservado até a resposta do anunciante." };
}

export async function updateReservationStatus(_previousState, formData) {
  const user = await getActionUser();
  if (!user) return { message: "Entre na sua conta para atualizar a reserva." };
  const id = Number(formData.get("reservationId"));
  const status = formData.get("status");
  if (!Number.isSafeInteger(id) || id <= 0 || !["confirmed", "cancelled", "completed"].includes(status)) return { message: "Dados da reserva inválidos." };
  try {
    await changeReservationStatus(user, id, status);
  } catch (error) {
    return { message: error.message || "Não foi possível atualizar a reserva." };
  }
  revalidatePath("/adote");
  revalidatePath("/perfil/produtos");
  revalidatePath("/admin");
  revalidatePath("/admin/produtos");
  revalidatePath("/admin/reservas");
  return { success: true, message: "Reserva atualizada." };
}
