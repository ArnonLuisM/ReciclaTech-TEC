import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold">Painel administrativo</h1>
        <p className="mt-2">Esta área está em desenvolvimento.</p>
      </main>
      <Footer />
    </div>
  );
}