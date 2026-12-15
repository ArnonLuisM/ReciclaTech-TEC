import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { requireUser } from "@/lib/authorization";
import { listMyDevices } from "@/services/devices";
import { listMyReservations, listReservationsForOwner } from "@/services/reservations";
import ReservationStatusForm from "@/components/ReservationStatusForm";
import { connection } from "next/server";

const productStatus = { available: "Disponível", reserved: "Reservado", donated: "Entregue", inactive: "Inativo" };
const reservationStatus = { pending: "Pendente", confirmed: "Confirmada", cancelled: "Cancelada", completed: "Concluída" };

function ReservationCard({ reservation, role }) {
  const isOwner = role === "owner";
  const canConfirm = isOwner && reservation.status === "pending";
  const canComplete = isOwner && reservation.status === "confirmed";
  const canCancel = reservation.status === "pending" || (isOwner && reservation.status === "confirmed");
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 className="font-bold text-gray-900">{reservation.device_type}</h3><p className="text-sm text-gray-600">{isOwner ? `Solicitante: ${reservation.requester_name || reservation.adopter_name || "Usuário"}` : `Anunciante: ${reservation.owner_name || "Comunidade ReciclaTech"}`}</p></div>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">{reservationStatus[reservation.status]}</span>
      </div>
      {reservation.purpose && <p className="mt-3 text-sm text-gray-700">{reservation.purpose}</p>}
      {reservation.status === "pending" && <p className="mt-2 text-xs text-gray-500">A reserva aguarda a resposta do anunciante.</p>}
      {canConfirm || canComplete || canCancel ? <div className="mt-4 flex flex-wrap gap-2">
        {canConfirm && <ReservationStatusForm reservationId={reservation.id} status="confirmed">Confirmar</ReservationStatusForm>}
        {canComplete && <ReservationStatusForm reservationId={reservation.id} status="completed">Marcar como entregue</ReservationStatusForm>}
        {canCancel && <ReservationStatusForm reservationId={reservation.id} status="cancelled" danger>Cancelar reserva</ReservationStatusForm>}
      </div> : null}
    </article>
  );
}

export default async function MyProductsPage() {
  await connection();
  const user = await requireUser();
  const [products, reservations, received] = await Promise.all([
    listMyDevices(user.id), listMyReservations(user.id), listReservationsForOwner(user.id),
  ]);
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]">
      <header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-4 py-10 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-semibold text-(--darkEmerald)">Minha conta</p><h1 className="text-3xl font-bold text-gray-900">Minha atividade</h1></div><Link href="/doacoes/nova" className="rounded-full bg-(--darkEmerald) px-5 py-2 font-semibold text-white">Cadastrar produto</Link></div>
        <section><h2 className="mb-4 text-2xl font-bold text-gray-900">Meus produtos</h2>
          {products.length ? <div className="grid gap-4 sm:grid-cols-2">{products.map((product) => <article key={product.id} className="flex gap-4 rounded-xl bg-white p-4 shadow"><Image src={product.photo || "/img/reciclaTech.png"} alt="" width={112} height={112} className="h-28 w-28 rounded-lg bg-gray-100 object-cover" /><div><h3 className="font-bold text-gray-900">{product.device_type}</h3><p className="text-sm text-gray-600">{product.category} · {product.location_city || "Local não informado"}</p><p className="mt-2 text-sm font-semibold text-(--darkEmerald)">{productStatus[product.status]}</p>{["available", "inactive"].includes(product.status) && <Link href={`/doacoes/${product.id}/editar`} className="mt-2 inline-block text-sm font-semibold text-(--darkEmerald) underline">Editar produto</Link>}</div></article>)}</div> : <p className="rounded-xl bg-white p-6 text-gray-700">Você ainda não cadastrou produtos.</p>}
        </section>
        <section><h2 className="mb-4 text-2xl font-bold text-gray-900">Minhas reservas</h2>
          {reservations.length ? <div className="space-y-3">{reservations.map((reservation) => <ReservationCard key={`mine-${reservation.id}`} reservation={reservation} role="requester" />)}</div> : <p className="rounded-xl bg-white p-6 text-gray-700">Você ainda não fez reservas. <Link className="font-semibold text-(--darkEmerald) underline" href="/adote">Encontrar produtos</Link></p>}
        </section>
        <section><h2 className="mb-4 text-2xl font-bold text-gray-900">Reservas nos meus produtos</h2>
          {received.length ? <div className="space-y-3">{received.map((reservation) => <ReservationCard key={`received-${reservation.id}`} reservation={reservation} role="owner" />)}</div> : <p className="rounded-xl bg-white p-6 text-gray-700">Nenhuma reserva recebida.</p>}
        </section>
      </main>
      <Footer />
    </div>
  );
}
