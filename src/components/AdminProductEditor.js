"use client";

import { useActionState } from "react";
import { updateAdminDeviceAction } from "@/actions/devices";

const conditions = [["novo", "Novo"], ["bom", "Bom estado"], ["funcional", "Funcional"], ["com_defeito", "Com defeito"], ["para_pecas", "Para peças"]];
const statuses = [["available", "Disponível"], ["reserved", "Reservado"], ["donated", "Entregue"], ["inactive", "Inativo"]];
const inputClass = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900";

export default function AdminProductEditor({ product }) {
  const [state, action, pending] = useActionState(updateAdminDeviceAction, null);
  return (
    <form action={action} className="mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={product.id} />
      <label className="text-sm font-semibold">Nome<input className={inputClass} name="deviceType" required maxLength={100} defaultValue={product.device_type} /></label>
      <label className="text-sm font-semibold">Categoria<input className={inputClass} name="category" required maxLength={100} defaultValue={product.category} /></label>
      <label className="text-sm font-semibold">Conservação<select className={inputClass} name="condition" defaultValue={product.device_condition}>{conditions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label className="text-sm font-semibold">Cidade<input className={inputClass} name="city" maxLength={150} defaultValue={product.location_city || ""} required /></label>
      <label className="text-sm font-semibold">Status<select className={inputClass} name="status" defaultValue={product.status}>{statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label className="text-sm font-semibold sm:col-span-2">Descrição<textarea className={inputClass} rows={3} name="description" maxLength={5000} required defaultValue={product.description || ""} /></label>
      <label className="text-sm font-semibold sm:col-span-2">Informações adicionais<textarea className={inputClass} rows={2} name="additionalInfo" maxLength={2000} defaultValue={product.additional_info || ""} /></label>
      {state?.message && <p className={state.success ? "text-sm text-green-800 sm:col-span-2" : "text-sm text-red-700 sm:col-span-2"} role="status">{state.message}</p>}
      <button disabled={pending} className="rounded-full bg-(--darkEmerald) px-5 py-2 font-semibold text-white disabled:opacity-60 sm:col-span-2">{pending ? "Salvando..." : "Salvar alterações"}</button>
    </form>
  );
}
