import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductForm from "@/components/ProductForm";
import { requireUser } from "@/lib/authorization";
import { connection } from "next/server";

export default async function NewProductPage() {
  await connection();
  await requireUser();
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]">
      <header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto my-10 w-full max-w-3xl flex-1 px-4 sm:px-8">
        <section className="rounded-2xl bg-(--mintCream) p-6 shadow-lg sm:p-10">
          <p className="mb-2 font-semibold text-(--darkEmerald)">Economia circular</p>
          <h1 className="mb-3 text-3xl font-bold text-gray-900">Cadastrar produto</h1>
          <p className="mb-8 text-gray-700">Compartilhe um item que ainda pode ser útil para outra pessoa. Seu e-mail não será exibido publicamente.</p>
          <ProductForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}
