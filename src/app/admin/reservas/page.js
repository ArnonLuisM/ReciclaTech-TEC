import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReservationStatusForm from "@/components/ReservationStatusForm";
import { requireAdmin } from "@/lib/authorization";
import { listAdminReservations } from "@/services/reservations";
import { connection } from "next/server";

const statusLabels = { pending: "Pendente", confirmed: "Confirmada", cancelled: "Cancelada", completed: "Concluída" };

export default async function AdminReservationsPage({ searchParams }) {
  await connection();
  await requireAdmin();
  const params = await searchParams;
  const userId = Number(params?.userId);
  const reservations = await listAdminReservations({ userId: Number.isSafeInteger(userId) && userId > 0 ? userId : null });
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-8">
        <div className="mb-6"><Link href="/admin" className="text-sm font-semibold text-(--darkEmerald)">← Painel administrativo</Link><h1 className="mt-2 text-3xl font-bold text-gray-900">Gerenciar reservas</h1>{userId > 0 && <Link href="/admin/reservas" className="text-sm text-(--darkEmerald) underline">Exibindo reservas deste usuário · limpar filtro</Link>}</div>
        <div className="space-y-3">{reservations.map((item) => <article key={item.id} className="rounded-xl bg-white p-5 shadow">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-bold text-gray-900">{item.device_type}</h2><p className="text-sm text-gray-600">Solicitante: {item.requester_name || item.adopter_name || "Usuário"} · Anunciante: {item.owner_name || "Conta removida"}</p><p className="text-xs text-gray-500">{new Date(item.created_at).toLocaleDateString("pt-BR")}</p></div><span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">{statusLabels[item.status]}</span></div>
          {item.purpose && <p className="mt-3 text-sm text-gray-700">{item.purpose}</p>}
          {item.status === "pending" && <div className="mt-4 flex flex-wrap gap-2"><ReservationStatusForm reservationId={item.id} status="confirmed">Confirmar</ReservationStatusForm><ReservationStatusForm reservationId={item.id} status="cancelled" danger>Cancelar</ReservationStatusForm></div>}
          {item.status === "confirmed" && <div className="mt-4 flex flex-wrap gap-2"><ReservationStatusForm reservationId={item.id} status="completed">Concluir entrega</ReservationStatusForm><ReservationStatusForm reservationId={item.id} status="cancelled" danger>Cancelar</ReservationStatusForm></div>}
        </article>)}{reservations.length === 0 && <p className="rounded-xl bg-white p-8 text-center text-gray-600">Nenhuma reserva encontrada.</p>}</div>
      </main><Footer /></div>
  );
}
