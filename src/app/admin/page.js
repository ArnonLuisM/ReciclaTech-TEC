import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { requireAdmin } from "@/lib/authorization";
import { getAdminDashboardStats } from "@/services/admin";
import { connection } from "next/server";

const metrics = [
  ["Usuários", "users"], ["Usuários ativos", "activeUsers"], ["Produtos", "products"],
  ["Disponíveis", "availableProducts"], ["Reservados", "reservedProducts"],
  ["Entregues / reutilizados", "deliveredProducts"], ["Reservas realizadas", "reservations"],
];

export default async function AdminPage() {
  await connection();
  await requireAdmin();
  const stats = await getAdminDashboardStats();
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]">
      <header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        <p className="font-semibold text-(--darkEmerald)">ReciclaTech</p>
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Painel administrativo</h1>
        <nav className="mb-8 flex flex-wrap gap-3" aria-label="Administração">
          <Link className="rounded-full bg-(--darkEmerald) px-5 py-2 font-semibold text-white" href="/admin">Visão geral</Link>
          <Link className="rounded-full border border-(--darkEmerald) px-5 py-2 font-semibold text-(--darkEmerald)" href="/admin/usuarios">Usuários</Link>
          <Link className="rounded-full border border-(--darkEmerald) px-5 py-2 font-semibold text-(--darkEmerald)" href="/admin/produtos">Produtos</Link>
          <Link className="rounded-full border border-(--darkEmerald) px-5 py-2 font-semibold text-(--darkEmerald)" href="/admin/reservas">Reservas</Link>
        </nav>
        <section aria-label="Indicadores da plataforma" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(([label, key]) => <article key={key} className="rounded-2xl bg-white p-6 shadow"><p className="text-sm font-semibold text-gray-600">{label}</p><p className="mt-2 text-4xl font-bold text-(--darkEmerald)">{Number(stats[key]).toLocaleString("pt-BR")}</p></article>)}
        </section>
        <p className="mt-6 text-sm text-gray-600">Indicadores atualizados diretamente a partir do banco de dados.</p>
      </main>
      <Footer />
    </div>
  );
}
