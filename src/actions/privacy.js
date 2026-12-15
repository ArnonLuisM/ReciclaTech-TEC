"use server";

import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getActionUser } from "@/lib/authorization";
import { anonymizeUserAccount, findUserForAccountClosure } from "@/services/users";

export async function closeMyAccount(_previousState, formData) {
  const user = await getActionUser();
  if (!user) return { message: "Entre na sua conta para continuar." };
  if (user.role === "admin") return { message: "Contas administrativas devem ser encerradas por um administrador responsável." };
  if (formData.get("confirmation") !== "EXCLUIR") return { message: "Digite EXCLUIR para confirmar." };
  const password = formData.get("password");
  if (typeof password !== "string" || !password) return { message: "Informe sua senha atual." };
  const account = await findUserForAccountClosure(user.id);
  if (!account || !(await bcrypt.compare(password, account.password_hash))) return { message: "Senha atual incorreta." };
  const replacementPasswordHash = await bcrypt.hash(randomBytes(48).toString("hex"), 10);
  await anonymizeUserAccount(user.id, replacementPasswordHash);
  (await cookies()).delete("reciclatech_session");
  redirect("/login?conta=encerrada");
}
