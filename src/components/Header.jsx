import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/authorization";
import { logout } from "@/actions/auth";

export default async function Header() {
  const user = await getCurrentUser();
  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 py-4 font-semibold text-(--mintCream) sm:flex-row sm:px-8 lg:px-12">
      <Link href="/" className="flex items-center gap-3">
        <Image src="/img/reciclaTech.png" alt="Logo ReciclaTech" width={32} height={32} className="h-8 w-8" />
        <span>ReciclaTech</span>
      </Link>
      <nav aria-label="Navegação principal" className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/">Início</Link>
        <Link href="/adote">Encontrar produtos</Link>
        <Link href="/ranking">Ranking</Link>
        {user && <Link href="/doacoes/nova">Cadastrar produto</Link>}
        {user && <Link href="/perfil/produtos">Minha atividade</Link>}
        {user?.role === "admin" && <Link href="/admin">Administração</Link>}
      </nav>
      <div className="flex flex-wrap items-center justify-center gap-3 text-black">
        {user ? (
          <>
            <Link href="/perfil" className="rounded-full border border-black bg-(--mintCream) px-5 py-2">Meu perfil</Link>
            <form action={logout}><button className="rounded-full border border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) px-6 py-2 text-(--mintCream)">Sair</button></form>
          </>
        ) : (
          <>
            <Link href="/cadastro" className="rounded-full border border-black bg-(--mintCream) px-5 py-2">Cadastrar</Link>
            <Link href="/login" className="rounded-full border border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) px-8 py-2 text-(--mintCream)">Login</Link>
          </>
        )}
      </div>
    </div>
  );
}
