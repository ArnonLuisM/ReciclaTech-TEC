
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { findUserById } from "@/services/users";
import ProfileForm from "@/components/ProfileForm";
import styles from "@/app/auth.module.css";

export default async function PerfilPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const user = await findUserById(session.userId);

  if (!user) {
    redirect("/login");
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.formPanel}>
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
        </div>
      </section>
    </main>
  );
}