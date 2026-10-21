"use client";

import { useActionState } from "react";
import { register } from "@/actions/auth";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, null);

  return (
    <form action={formAction}>
        <input name="name" placeholder="Nome" defaultValue={state?.values?.name} />
        {state?.errors?.name && <p>{state.errors.name[0]}</p>}

        <input name="email" type="email" placeholder="E-mail" defaultValue={state?.values?.email} />
        {state?.errors?.email && <p>{state.errors.email[0]}</p>}

        <input name="password" type="password" placeholder="Senha" />
        {state?.errors?.password && <p>{state.errors.password[0]}</p>}

        <input name="street" type="street" placeholder="Rua" />
        {state?.errors?.street && <p>{state.errors.street[0]}</p>}

        <input name="city" type="city" placeholder="Cidade" />
        {state?.errors?.city && <p>{state.errors.city[0]}</p>}

        <input name="state" type="state" placeholder="Estado" />
        {state?.errors?.state && <p>{state.errors.state[0]}</p>}

        <input name="zipcode" type="zipcode" placeholder="CEP" />
        {state?.errors?.zipcode && <p>{state.errors.zipcode[0]}</p>}

      <input name="number" type="number" placeholder="Número" />
      {state?.errors?.number && <p>{state.errors.number[0]}</p>}

      <input name="complement" type="complement" placeholder="Complemento (opcional)" />
      {state?.errors?.complement && <p>{state.errors.complement[0]}</p>}
    
    {state?.errors && (
        <pre>
            {JSON.stringify(state.errors, null, 2)}
        </pre>
    )}
      <button type="submit" disabled={pending}>
        {pending ? "Cadastrando..." : "Cadastrar"}
      </button>
    </form>
  );
}