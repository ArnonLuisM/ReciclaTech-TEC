"use client";

import { useActionState } from "react";
import { requestReservation } from "@/actions/reservations";

export default function ReservationForm({ deviceId }) {
  const [state, action, pending] = useActionState(requestReservation, null);
  return (
    <form action={action} className="mt-4 space-y-3">
      <input type="hidden" name="deviceId" value={deviceId} />
      <label className="block text-sm text-gray-700" htmlFor={`purpose-${deviceId}`}>Mensagem ao anunciante (opcional)</label>
      <textarea id={`purpose-${deviceId}`} name="purpose" rows={2} maxLength={1000} className="w-full rounded-lg border border-gray-300 bg-white p-2 text-sm" placeholder="Combine os detalhes da retirada." />
      {state?.message && <p className={state.success ? "text-sm text-green-800" : "text-sm text-red-700"} role="status">{state.message}</p>}
      <button disabled={pending} className="w-full rounded-full bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) px-5 py-2 font-semibold text-white disabled:opacity-60">
        {pending ? "Solicitando..." : "Reservar produto"}
      </button>
    </form>
  );
}
