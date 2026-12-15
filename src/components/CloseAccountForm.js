"use client";

import { useActionState } from "react";
import { closeMyAccount } from "@/actions/privacy";

export default function CloseAccountForm() {
  const [state, action, pending] = useActionState(closeMyAccount, null);
  return (
    <details className="mt-8 rounded-xl border border-red-200 bg-white p-5">
      <summary className="cursor-pointer font-semibold text-red-800">Encerrar minha conta</summary>
      <div className="mt-4">
        <p className="mb-4 text-sm text-gray-700">Seu perfil será anonimizado, suas ofertas serão desativadas e as reservas abertas serão canceladas. O registro mínimo necessário será mantido para preservar a integridade do histórico da plataforma.</p>
        <form action={action} className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold text-gray-800">Senha atual<input name="password" type="password" autoComplete="current-password" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
          <label className="text-sm font-semibold text-gray-800">Digite EXCLUIR para confirmar<input name="confirmation" required pattern="EXCLUIR" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" /></label>
          {state?.message && <p className="text-sm text-red-700 sm:col-span-2" role="alert">{state.message}</p>}
          <button disabled={pending} className="rounded-full border border-red-700 px-5 py-2 font-semibold text-red-700 disabled:opacity-60 sm:col-span-2">{pending ? "Encerrando..." : "Encerrar e anonimizar conta"}</button>
        </form>
      </div>
    </details>
  );
}
