"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { login } from "@/actions/auth";
import styles from "@/app/auth.module.css";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <form action={formAction} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Digite seu e-mail"
            autoComplete="email"
            defaultValue={state?.values?.email}
            aria-invalid={Boolean(state?.errors?.email)}
            aria-describedby={state?.errors?.email ? "email-error" : undefined}
            required
          />
          {state?.errors?.email && (
            <p id="email-error" className={styles.error} role="alert">
              {state.errors.email[0]}
            </p>
          )}
        </div>

        <div className={`${styles.field} ${styles.passwordField}`}>
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Digite sua senha"
            autoComplete="current-password"
            aria-invalid={Boolean(state?.errors?.password)}
            aria-describedby={
              state?.errors?.password ? "password-error" : undefined
            }
            required
          />
          <button
            type="button"
            className={styles.passwordToggle}
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((visible) => !visible)}
          >
            <Image
              src={
                showPassword
                  ? "/img/olhinhoFechado.png"
                  : "/img/olhinho.png"
              }
              alt=""
              width={24}
              height={24}
            />
          </button>
          {state?.errors?.password && (
            <p id="password-error" className={styles.error} role="alert">
              {state.errors.password[0]}
            </p>
          )}
        </div>

        {state?.message && (
          <p className={styles.formError} role="alert">
            {state.message}
          </p>
        )}

        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className={styles.registerPrompt}>
        Não tem uma conta? <Link href="/cadastro">Cadastre-se</Link>
      </p>
    </>
  );
}
