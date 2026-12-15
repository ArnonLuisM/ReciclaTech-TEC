import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdminProductEditor from "@/components/AdminProductEditor";
import { requireAdmin } from "@/lib/authorization";
import { listAdminDevices, listCategories } from "@/services/devices";
import { connection } from "next/server";

const statusLabels = { available: "Disponível", reserved: "Reservado", donated: "Entregue", inactive: "Inativo" };

export default async function AdminProductsPage({ searchParams }) {
  await connection();
  await requireAdmin();
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim().slice(0, 100) : "";
  const category = typeof params?.category === "string" ? params.category.slice(0, 100) : "";
  const status = typeof params?.status === "string" ? params.status : "all";
  const ownerId = Number(params?.owner);
  const [products, categories] = await Promise.all([
    listAdminDevices({ query, category, status, ownerId: Number.isSafeInteger(ownerId) && ownerId > 0 ? ownerId : null }),
    listCategories(),
  ]);
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        <div className="mb-6"><Link href="/admin" className="text-sm font-semibold text-(--darkEmerald)">← Painel administrativo</Link><h1 className="mt-2 text-3xl font-bold text-gray-900">Gerenciar produtos</h1></div>
        <form method="get" className="mb-6 grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-2 lg:grid-cols-[1fr_180px_180px_auto]">
          {ownerId > 0 && <input type="hidden" name="owner" value={ownerId} />}
          <input name="q" defaultValue={query} maxLength={100} placeholder="Produto, descrição, anunciante ou e-mail" aria-label="Pesquisar produtos" className="rounded-lg border border-gray-300 px-4 py-2" />
          <select name="category" defaultValue={category} aria-label="Categoria" className="rounded-lg border border-gray-300 bg-white px-3 py-2"><option value="">Todas as categorias</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          <select name="status" defaultValue={status} aria-label="Status" className="rounded-lg border border-gray-300 bg-white px-3 py-2"><option value="all">Todos os status</option>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <button className="rounded-full bg-(--darkEmerald) px-6 py-2 font-semibold text-white">Filtrar</button>
        </form>
        <div className="space-y-4">{products.map((product) => <article key={product.id} className="rounded-2xl bg-white p-5 shadow">
          <div className="flex flex-wrap items-start gap-4"><Image src={product.photo || "/img/reciclaTech.png"} alt="" width={96} height={96} className="h-24 w-24 rounded-lg bg-gray-100 object-cover" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold text-gray-900">{product.device_type}</h2><span className="rounded-full bg-gray-100 px-3 py-1 text-xs">{statusLabels[product.status]}</span></div><p className="mt-1 text-sm text-gray-600">Anunciante: {product.owner_name || "Conta removida"} {product.owner_email ? `· ${product.owner_email}` : ""}</p><p className="text-sm text-gray-600">{product.category} · {product.location_city || "Local não informado"}</p></div></div>
          <details className="mt-4"><summary className="cursor-pointer font-semibold text-(--darkEmerald)">Ver e editar detalhes</summary><AdminProductEditor product={product} /></details>
        </article>)}{products.length === 0 && <p className="rounded-xl bg-white p-8 text-center text-gray-600">Nenhum produto encontrado.</p>}</div>
      </main><Footer /></div>
  );
}
