import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { connection } from "next/server";
import { listRanking } from "@/services/ranking";

export default async function RankingPage() {
  await connection();
  const users = await listRanking();
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-8"><p className="font-semibold text-(--darkEmerald)">Comunidade ReciclaTech</p><h1 className="mb-8 text-3xl font-bold text-gray-900">Ranking de impacto</h1>
        {users.length ? <ol className="space-y-3">{users.map((user, index) => <li key={`${user.name}-${index}`} className="flex items-center justify-between rounded-xl bg-white p-5 shadow"><div className="flex items-center gap-4"><span className="grid h-10 w-10 place-items-center rounded-full bg-(--mintCream) font-bold text-(--darkEmerald)">{index + 1}</span><span className="font-semibold text-gray-900">{user.name}</span></div><span className="font-bold text-(--darkEmerald)">{Number(user.points).toLocaleString("pt-BR")} pontos</span></li>)}</ol> : <p className="rounded-xl bg-white p-8 text-gray-700">O ranking será atualizado conforme a comunidade registra suas ações.</p>}
      </main><Footer /></div>
  );
}
