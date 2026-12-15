"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createDeviceAction, updateDeviceAction } from "@/actions/devices";
import styles from "@/app/auth.module.css";

const categories = ["Celulares", "Computadores", "Acessórios", "Eletrodomésticos", "Áudio e vídeo", "Outros"];
const conditions = [
  ["novo", "Novo"], ["bom", "Bom estado"], ["funcional", "Funcional"],
  ["com_defeito", "Com defeito"], ["para_pecas", "Para peças"],
];

function FieldError({ id, errors }) {
  return errors?.[id] ? <p className={styles.error} role="alert">{errors[id][0]}</p> : null;
}

export default function ProductForm({ product = null }) {
  const [state, action, pending] = useActionState(product ? updateDeviceAction : createDeviceAction, null);
  const value = (key, fallback = "") => state?.values?.[key] ?? fallback;
  return (
    <form action={action} className={styles.form} encType="multipart/form-data">
      {state?.message && <p className={state.success ? styles.success : styles.formError} role="status">{state.message}</p>}
      {product && <><input type="hidden" name="id" value={product.id} /><input type="hidden" name="currentPhoto" value={product.photo || ""} /><p className="mb-5 text-sm text-gray-600">Se o produto estiver reservado ou entregue, os dados do anúncio ficam protegidos contra alterações.</p></>}
      <div className={styles.field}>
        <label htmlFor="deviceType">Nome do produto</label>
        <input id="deviceType" name="deviceType" maxLength={100} required defaultValue={value("deviceType", product?.device_type)} placeholder="Ex.: Notebook Dell Inspiron" />
        <FieldError id="deviceType" errors={state?.errors} />
      </div>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="category">Categoria</label>
          <select id="category" name="category" required defaultValue={value("category", product?.category)} className="w-full border-b border-black/20 bg-transparent py-2 text-[#212529]">
            <option value="" disabled>Selecione</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <FieldError id="category" errors={state?.errors} />
        </div>
        <div className={styles.field}>
          <label htmlFor="condition">Estado de conservação</label>
          <select id="condition" name="condition" required defaultValue={value("condition", product?.device_condition)} className="w-full border-b border-black/20 bg-transparent py-2 text-[#212529]">
            <option value="" disabled>Selecione</option>
            {conditions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <FieldError id="condition" errors={state?.errors} />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="description">Descrição detalhada</label>
        <textarea id="description" name="description" rows={5} maxLength={5000} required defaultValue={value("description", product?.description)} className="w-full resize-y rounded-lg border border-black/20 bg-white/70 p-3 text-[#212529]" placeholder="Descreva o estado, funcionamento e o que acompanha o produto." />
        <FieldError id="description" errors={state?.errors} />
      </div>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="city">Cidade disponível</label>
          <input id="city" name="city" maxLength={150} required defaultValue={value("city", product?.location_city)} placeholder="Cidade, UF" />
          <FieldError id="city" errors={state?.errors} />
        </div>
        <div className={styles.field}>
          <label htmlFor="photo">{product ? "Trocar imagem (opcional; JPEG, PNG ou WebP, até 5 MB)" : "Imagem (JPEG, PNG ou WebP, até 5 MB)"}</label>
          <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required={!product} className="w-full text-sm text-[#212529]" />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="additionalInfo">Informações adicionais (opcional)</label>
        <textarea id="additionalInfo" name="additionalInfo" rows={3} maxLength={2000} defaultValue={value("additionalInfo", product?.additional_info)} className="w-full resize-y rounded-lg border border-black/20 bg-white/70 p-3 text-[#212529]" placeholder="Horários para retirada ou observações úteis." />
      </div>
      {state?.success && <Link href="/perfil/produtos" className="mb-3 inline-block font-semibold text-(--darkEmerald) underline">Voltar à minha atividade</Link>}
      <button className={styles.submit} type="submit" disabled={pending}>{pending ? "Salvando..." : product ? "Salvar alterações" : "Disponibilizar produto"}</button>
    </form>
  );
}
