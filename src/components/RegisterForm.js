"use client";

import { useActionState, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { register } from "@/actions/auth";
import styles from "@/app/auth.module.css";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, null);
  const [stepOverride, setStepOverride] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const personalFieldsRef = useRef(null);

  const hasPersonalErrors = ["name", "email", "password"].some(
    (field) => state?.errors?.[field]
  );
  const resultStep = state?.errors ? (hasPersonalErrors ? 1 : 2) : 1;
  const step =
    stepOverride?.state === state ? stepOverride.value : resultStep;

  function showAddressStep() {
    const inputs = personalFieldsRef.current?.querySelectorAll("input") ?? [];
    for (const input of inputs) {
      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }
    }
    setStepOverride({ value: 2, state });
  }

  function handleSubmit(event) {
    if (step === 1) {
      event.preventDefault();
      showAddressStep();
    }
  }

  return (
    <>
      <h1 className={`${styles.title} ${styles.registerTitle}`}>
        {step === 1 ? "Insira os dados abaixo" : "Informe seu endereço"}
      </h1>
      <p className={styles.stepIndicator} aria-live="polite">
        Etapa {step} de 2
      </p>

      <form
        action={formAction}
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
      >
        <div ref={personalFieldsRef} hidden={step !== 1}>
          <div className={styles.field}>
            <label htmlFor="register-name">Nome completo</label>
            <input
              id="register-name"
              name="name"
              type="text"
              placeholder="Insira seu nome completo"
              defaultValue={state?.values?.name}
              aria-invalid={Boolean(state?.errors?.name)}
              aria-describedby={
                state?.errors?.name ? "register-name-error" : undefined
              }
              autoComplete="name"
              required
            />
            {state?.errors?.name && (
              <p id="register-name-error" className={styles.error} role="alert">
                {state.errors.name[0]}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="register-email">E-mail</label>
            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="exemplo@gmail.com"
              defaultValue={state?.values?.email}
              aria-invalid={Boolean(state?.errors?.email)}
              aria-describedby={
                state?.errors?.email ? "register-email-error" : undefined
              }
              autoComplete="email"
              required
            />
            {state?.errors?.email && (
              <p id="register-email-error" className={styles.error} role="alert">
                {state.errors.email[0]}
              </p>
            )}
          </div>

          <div className={`${styles.field} ${styles.passwordField}`}>
            <label htmlFor="register-password">Senha</label>
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Insira sua senha"
              autoComplete="new-password"
              aria-invalid={Boolean(state?.errors?.password)}
              aria-describedby={
                state?.errors?.password ? "register-password-error" : undefined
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
              <p
                id="register-password-error"
                className={styles.error}
                role="alert"
              >
                {state.errors.password[0]}
              </p>
            )}
          </div>

          <button
            type="button"
            className={styles.submit}
            onClick={showAddressStep}
          >
            Avançar →
          </button>
        </div>

        <div hidden={step !== 2}>
          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="register-street">Rua/Avenida</label>
              <input
                id="register-street"
                name="street"
                type="text"
                placeholder="Insira sua rua"
                defaultValue={state?.values?.street}
                aria-invalid={Boolean(state?.errors?.street)}
                aria-describedby={
                  state?.errors?.street ? "register-street-error" : undefined
                }
                autoComplete="address-line1"
                required
              />
              {state?.errors?.street && (
                <p
                  id="register-street-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.street[0]}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="register-number">Número</label>
              <input
                id="register-number"
                name="number"
                type="text"
                placeholder="Número"
                defaultValue={state?.values?.number}
                aria-invalid={Boolean(state?.errors?.number)}
                aria-describedby={
                  state?.errors?.number ? "register-number-error" : undefined
                }
                required
              />
              {state?.errors?.number && (
                <p
                  id="register-number-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.number[0]}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="register-complement">
                Complemento (opcional)
              </label>
              <input
                id="register-complement"
                name="complement"
                type="text"
                placeholder="Apto, Bloco, etc."
                defaultValue={state?.values?.complement}
                aria-invalid={Boolean(state?.errors?.complement)}
                aria-describedby={
                  state?.errors?.complement
                    ? "register-complement-error"
                    : undefined
                }
              />
              {state?.errors?.complement && (
                <p
                  id="register-complement-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.complement[0]}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="register-zipcode">CEP</label>
              <input
                id="register-zipcode"
                name="zipcode"
                type="text"
                placeholder="00000-000"
                defaultValue={state?.values?.zipcode}
                aria-invalid={Boolean(state?.errors?.zipcode)}
                aria-describedby={
                  state?.errors?.zipcode ? "register-zipcode-error" : undefined
                }
                autoComplete="postal-code"
                required
              />
              {state?.errors?.zipcode && (
                <p
                  id="register-zipcode-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.zipcode[0]}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="register-city">Cidade</label>
              <input
                id="register-city"
                name="city"
                type="text"
                placeholder="Sua cidade"
                defaultValue={state?.values?.city}
                aria-invalid={Boolean(state?.errors?.city)}
                aria-describedby={
                  state?.errors?.city ? "register-city-error" : undefined
                }
                autoComplete="address-level2"
                required
              />
              {state?.errors?.city && (
                <p
                  id="register-city-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.city[0]}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="register-state">Estado</label>
              <input
                id="register-state"
                name="state"
                type="text"
                placeholder="UF"
                maxLength={2}
                autoCapitalize="characters"
                defaultValue={state?.values?.state}
                aria-invalid={Boolean(state?.errors?.state)}
                aria-describedby={
                  state?.errors?.state ? "register-state-error" : undefined
                }
                autoComplete="address-level1"
                required
              />
              {state?.errors?.state && (
                <p
                  id="register-state-error"
                  className={styles.error}
                  role="alert"
                >
                  {state.errors.state[0]}
                </p>
              )}
            </div>
          </div>

          <div className={styles.stepActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setStepOverride({ value: 1, state })}
              disabled={pending}
            >
              ← Voltar
            </button>
            <button
              type="submit"
              className={styles.submit}
              disabled={pending}
            >
              {pending ? "Cadastrando..." : "Cadastrar"}
            </button>
          </div>
        </div>
      </form>

      <p className={styles.registerPrompt}>
        Já tem uma conta? <Link href="/login">Entrar</Link>
      </p>
    </>
  );
}