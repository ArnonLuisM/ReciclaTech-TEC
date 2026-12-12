import Image from "next/image";
import LoginForm from "@/components/LoginForm";
import styles from "@/app/auth.module.css";

export default async function LoginPage({ searchParams }) {
  const { cadastro } = await searchParams;

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="login-title">
        <div className={styles.imagePanel}>
          <Image
            src="/img/reciclaTech.png"
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 44vw"
            className={styles.image}
          />
        </div>

        <div className={styles.formPanel}>
          <div className={styles.brand}>
            <Image
              src="/img/reciclaTech.png"
              alt=""
              width={53}
              height={49}
              className={styles.logo}
            />
            <span>ReciclaTech</span>
          </div>

          <h1 id="login-title" className={styles.title}>
            Bem-vindo(a) de volta!
          </h1>

          {cadastro === "ok" && (
            <p className={styles.success} role="status">
              Cadastro realizado com sucesso! Faça login.
            </p>
          )}

          <LoginForm />
        </div>
      </section>
    </main>
  );
}
