import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductForm from "@/components/ProductForm";
import { requireUser } from "@/lib/authorization";
import { findOwnedDevice } from "@/services/devices";
import { connection } from "next/server";

export default async function EditProductPage({ params }) {
  await connection();
  const user = await requireUser();
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isSafeInteger(productId) || productId <= 0) notFound();
  const product = await findOwnedDevice(user.id, productId);
  if (!product) notFound();
  const canEdit = ["available", "inactive"].includes(product.status);
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto my-10 w-full max-w-3xl flex-1 px-4 sm:px-8"><section className="rounded-2xl bg-(--mintCream) p-6 shadow-lg sm:p-10">
        <Link href="/perfil/produtos" className="text-sm font-semibold text-(--darkEmerald)">← Minha atividade</Link>
        <h1 className="mb-3 mt-3 text-3xl font-bold text-gray-900">Editar produto</h1>
        {canEdit ? <ProductForm product={product} /> : <p className="mt-6 rounded-xl bg-white p-5 text-gray-700">Este produto está {product.status === "reserved" ? "reservado" : "entregue"} e não pode ser alterado enquanto estiver neste estado.</p>}
      </section></main><Footer /></div>
  );
}
