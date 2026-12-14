import Image from "next/image";
import RegisterForm from "@/components/RegisterForm";
import styles from "@/app/auth.module.css";

export default function CadastroPage() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-label="Cadastro de usuário">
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

          <RegisterForm />
        </div>
      </section>
    </main>
  );
}