"use client";

import { useActionState } from "react";
import { updateReservationStatus } from "@/actions/reservations";

export default function ReservationStatusForm({ reservationId, status, children, danger = false }) {
  const [state, action, pending] = useActionState(updateReservationStatus, null);
  return (
    <form action={action}>
      <input type="hidden" name="reservationId" value={reservationId} />
      <input type="hidden" name="status" value={status} />
      <button disabled={pending} className={`rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-60 ${danger ? "border border-red-700 text-red-700" : "bg-(--darkEmerald) text-white"}`}>{pending ? "Atualizando..." : children}</button>
      {state?.message && <p className={state.success ? "mt-2 text-xs text-green-800" : "mt-2 text-xs text-red-700"} role="status">{state.message}</p>}
    </form>
  );
}
