
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { findUserById } from "@/services/users";
import ProfileForm from "@/components/ProfileForm";
import styles from "@/app/auth.module.css";
import CloseAccountForm from "@/components/CloseAccountForm";
import Link from "next/link";
import { connection } from "next/server";
import Header from "@/components/Header";

export default async function PerfilPage() {
  await connection();
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const user = await findUserById(session.userId);

  if (!user || !user.is_active) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-(--corDoFooter)">
        <Header />
      </header>

      <main className={`${styles.page} ${styles.profilePage}`}>
        <section className={`${styles.card} ${styles.profileCard}`}>
          <div className={`${styles.formPanel} ${styles.profileFormPanel}`}>
          <div className={styles.brand}>
            <img
              src="/img/reciclaTech.png"
              alt="Logo ReciclaTech"
              className={styles.logo}
            />
            ReciclaTech
          </div>

          <h1 className={styles.title}>Meu perfil</h1>

          <p className={styles.stepIndicator}>
            Consulte e atualize seus dados pessoais
          </p>

          <ProfileForm user={user} />
          <div className="mt-6 rounded-xl bg-white p-4 text-sm text-gray-700">
            <p className="font-semibold text-gray-900">Seus dados pessoais</p>
            <p className="mt-1">Consulte e corrija seus dados nesta página ou solicite uma cópia completa.</p>
            <a href="/api/perfil/dados" className="mt-3 inline-block font-semibold text-(--darkEmerald) underline">Baixar meus dados</a>
            <p className="mt-2">As informações do seu perfil são privadas e usadas para o funcionamento da plataforma.</p>
          </div>
          {user.role !== "admin" && <CloseAccountForm />}
          <p className="mt-5 text-center text-sm"><Link href="/perfil/produtos" className="font-semibold text-(--darkEmerald) underline">Acompanhar meus produtos e reservas</Link></p>
          </div>
        </section>
      </main>
    </div>
  );
}
