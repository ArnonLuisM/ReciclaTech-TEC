"use server";

import { revalidatePath } from "next/cache";
import { getActionUser } from "@/lib/authorization";
import { setUserActive } from "@/services/users";

export async function setUserActiveAction(formData) {
  const actor = await getActionUser();
  if (!actor || actor.role !== "admin") return;
  const id = Number(formData.get("userId"));
  const active = formData.get("active") === "1";
  if (!Number.isSafeInteger(id) || id <= 0 || id === Number(actor.id)) return;
  await setUserActive(id, active);
  revalidatePath("/admin/usuarios");
}
