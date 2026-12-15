import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReservationForm from "@/components/ReservationForm";
import { getCurrentUser } from "@/lib/authorization";
import { listAvailableDevices, listCategories } from "@/services/devices";
import { connection } from "next/server";

const conditionLabels = { novo: "Novo", bom: "Bom estado", funcional: "Funcional", com_defeito: "Com defeito", para_pecas: "Para peças" };
const statusLabels = { available: "Disponível", reserved: "Reservado", donated: "Entregue" };

export default async function BrowsePage({ searchParams }) {
  await connection();
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim().slice(0, 100) : "";
  const category = typeof params?.category === "string" ? params.category.slice(0, 100) : "";
  const [user, products, categories] = await Promise.all([
    getCurrentUser(),
    listAvailableDevices({ query, category }),
    listCategories(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]">
      <header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-semibold text-(--darkEmerald)">Reutilize, compartilhe, transforme</p><h1 className="mt-1 text-3xl font-bold text-gray-900">Produtos para adotar</h1></div>
          {user && <Link href="/doacoes/nova" className="rounded-full bg-(--darkEmerald) px-5 py-2 font-semibold text-white">Cadastrar produto</Link>}
        </div>
        <form method="get" className="mb-8 grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-[1fr_240px_auto]">
          <input name="q" defaultValue={query} maxLength={100} aria-label="Buscar produtos" placeholder="Buscar por produto, descrição ou cidade" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-900" />
          <select name="category" defaultValue={category} aria-label="Filtrar por categoria" className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900">
            <option value="">Todas as categorias</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <button className="rounded-full bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) px-6 py-2 font-semibold text-white">Filtrar</button>
        </form>
        {products.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center text-gray-700 shadow">Nenhum produto encontrado para estes filtros.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const ownProduct = user && String(user.id) === String(product.user_id);
              return (
                <article key={product.id} className="overflow-hidden rounded-2xl bg-white shadow-md">
                  <Image src={product.photo || "/img/reciclaTech.png"} alt={product.device_type} width={640} height={420} className="h-56 w-full bg-gray-100 object-cover" />
                  <div className="p-5">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <h2 className="text-xl font-bold text-gray-900">{product.device_type}</h2>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${product.status === "available" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{statusLabels[product.status]}</span>
                    </div>
                    <p className="mb-3 line-clamp-4 whitespace-pre-line text-sm text-gray-700">{product.description}</p>
                    <dl className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <div><dt className="font-semibold">Categoria</dt><dd>{product.category}</dd></div>
                      <div><dt className="font-semibold">Conservação</dt><dd>{conditionLabels[product.device_condition] || product.device_condition}</dd></div>
                      <div><dt className="font-semibold">Localização</dt><dd>{product.location_city || "Não informada"}</dd></div>
                      <div><dt className="font-semibold">Anunciante</dt><dd>{product.owner_name || "Comunidade ReciclaTech"}</dd></div>
                    </dl>
                    {product.additional_info && <p className="mt-3 border-t pt-3 text-sm text-gray-600"><strong>Informações adicionais:</strong> {product.additional_info}</p>}
                    {ownProduct ? <p className="mt-4 rounded-lg bg-gray-100 p-3 text-center text-sm font-semibold text-gray-600">Este é seu anúncio</p>
                      : product.status === "available" ? user ? <ReservationForm deviceId={product.id} /> : <Link href="/login" className="mt-4 block rounded-full bg-(--darkEmerald) px-5 py-2 text-center font-semibold text-white">Entre para reservar</Link>
                      : <p className="mt-4 rounded-lg bg-amber-50 p-3 text-center text-sm font-semibold text-amber-800">Produto indisponível para reserva</p>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
