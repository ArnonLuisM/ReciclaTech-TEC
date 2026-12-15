import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { setUserActiveAction } from "@/actions/admin";
import { requireAdmin } from "@/lib/authorization";
import { listAdminUsers } from "@/services/users";
import { connection } from "next/server";

export default async function AdminUsersPage({ searchParams }) {
  await connection();
  const actor = await requireAdmin();
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim().slice(0, 100) : "";
  const status = ["active", "inactive"].includes(params?.status) ? params.status : "all";
  const users = await listAdminUsers({ query, status });
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><Link href="/admin" className="text-sm font-semibold text-(--darkEmerald)">← Painel administrativo</Link><h1 className="mt-2 text-3xl font-bold text-gray-900">Gerenciar usuários</h1></div><span className="text-sm text-gray-600">Até 200 resultados</span></div>
        <form method="get" className="mb-6 grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-[1fr_220px_auto]">
          <input name="q" defaultValue={query} maxLength={100} placeholder="Pesquisar por nome ou e-mail" aria-label="Pesquisar usuários" className="rounded-lg border border-gray-300 px-4 py-2" />
          <select name="status" defaultValue={status} aria-label="Filtrar por situação" className="rounded-lg border border-gray-300 bg-white px-4 py-2"><option value="all">Todas as contas</option><option value="active">Ativas</option><option value="inactive">Desativadas</option></select>
          <button className="rounded-full bg-(--darkEmerald) px-6 py-2 font-semibold text-white">Filtrar</button>
        </form>
        <div className="space-y-3">{users.map((user) => <article key={user.id} className="grid gap-4 rounded-xl bg-white p-5 shadow md:grid-cols-[1fr_auto] md:items-center">
          <div><div className="flex flex-wrap items-center gap-2"><h2 className="font-bold text-gray-900">{user.name}</h2><span className="rounded-full bg-gray-100 px-2 py-1 text-xs">{user.role === "admin" ? "Administrador" : "Usuário"}</span><span className={`rounded-full px-2 py-1 text-xs ${user.is_active ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}>{user.is_active ? "Ativa" : "Desativada"}</span></div>
            <p className="mt-1 text-sm text-gray-600">{user.email}</p><p className="mt-1 text-xs text-gray-500">Cadastro: {new Date(user.created_at).toLocaleDateString("pt-BR")}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm"><Link className="font-semibold text-(--darkEmerald) underline" href={`/admin/produtos?owner=${user.id}`}>Produtos ({user.product_count})</Link><Link className="font-semibold text-(--darkEmerald) underline" href={`/admin/reservas?userId=${user.id}`}>Reservas feitas ({user.reservation_count})</Link></div>
          </div>
          {user.role !== "admin" && <form action={setUserActiveAction}><input type="hidden" name="userId" value={user.id} /><input type="hidden" name="active" value={user.is_active ? "0" : "1"} /><button className={`rounded-full border px-5 py-2 text-sm font-semibold ${user.is_active ? "border-red-700 text-red-700" : "border-(--darkEmerald) text-(--darkEmerald)"}`}>{user.is_active ? "Desativar conta" : "Reativar conta"}</button></form>}
          {String(actor.id) === String(user.id) && <span className="text-xs text-gray-500">Sua conta</span>}
        </article>)}{users.length === 0 && <p className="rounded-xl bg-white p-8 text-center text-gray-600">Nenhum usuário encontrado.</p>}</div>
      </main><Footer /></div>
  );
}
