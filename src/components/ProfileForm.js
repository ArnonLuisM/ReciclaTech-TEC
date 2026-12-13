
"use client";

import { useActionState } from "react";
import { updateProfile } from "@/actions/profile";
import styles from "@/app/auth.module.css";

const initialState = null;

export default function ProfileForm({ user }) {
  const [state, formAction, pending] = useActionState(
    updateProfile,
    initialState
  );

  return (
    <form action={formAction} className={styles.form}>
      {state?.message && (
        <p className={state.success ? styles.success : styles.formError}>
          {state.message}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="name">Nome completo</label>
        <input
          id="name"
          name="name"
          defaultValue={state?.values?.name ?? user.name}
          required
        />
        {state?.errors?.name?.map((error) => (
          <p key={error} className={styles.error}>{error}</p>
        ))}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          value={user.email}
          readOnly
        />
      </div>

      <h3>Endereço</h3>

      <div className={styles.field}>
        <label htmlFor="street">Rua</label>
        <input
          id="street"
          name="street"
          defaultValue={state?.values?.street ?? user.address_street ?? ""}
          required
        />
        {state?.errors?.street?.map((error) => (
          <p key={error} className={styles.error}>{error}</p>
        ))}
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="number">Número</label>
          <input
            id="number"
            name="number"
            defaultValue={state?.values?.number ?? user.address_number ?? ""}
            required
          />
          {state?.errors?.number?.map((error) => (
            <p key={error} className={styles.error}>{error}</p>
          ))}
        </div>

        <div className={styles.field}>
          <label htmlFor="complement">Complemento</label>
          <input
            id="complement"
            name="complement"
            defaultValue={state?.values?.complement ?? user.address_complement ?? ""}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="city">Cidade</label>
        <input
          id="city"
          name="city"
          defaultValue={state?.values?.city ?? user.address_city ?? ""}
          required
        />
        {state?.errors?.city?.map((error) => (
          <p key={error} className={styles.error}>{error}</p>
        ))}
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="state">Estado (UF)</label>
          <input
            id="state"
            name="state"
            maxLength={2}
            defaultValue={state?.values?.state ?? user.address_state ?? ""}
            required
          />
          {state?.errors?.state?.map((error) => (
            <p key={error} className={styles.error}>{error}</p>
          ))}
        </div>

        <div className={styles.field}>
          <label htmlFor="zipcode">CEP</label>
          <input
            id="zipcode"
            name="zipcode"
            placeholder="00000-000"
            defaultValue={state?.values?.zipcode ?? user.address_zipcode ?? ""}
            required
          />
          {state?.errors?.zipcode?.map((error) => (
            <p key={error} className={styles.error}>{error}</p>
          ))}
        </div>
      </div>

      <div className={styles.field}>
        <label>Tipo de conta</label>
        <input value={user.role === "admin" ? "Administrador" : "Usuário"} readOnly />
      </div>

      <div className={styles.field}>
        <label>Pontos acumulados</label>
        <input value={user.points ?? 0} readOnly />
      </div>

      <button
        type="submit"
        className={styles.submit}
        disabled={pending}
      >
        {pending ? "Salvando..." : "Salvar alterações"}
      </button>
    </form>
  );
}
