
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { updateUserProfile } from "@/services/users";
import { profileSchema } from "@/validations/profile";

export async function updateProfile(prevState, formData) {
  const session = await getSession();

  if (!session) {
    return {
      message: "Você precisa estar logado para atualizar seu perfil.",
    };
  }

  const data = Object.fromEntries(formData);
  const result = profileSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: z.flattenError(result.error).fieldErrors,
      values: data,
    };
  }

  await updateUserProfile(session.userId, result.data);

  revalidatePath("/perfil");

  return {
    success: true,
    message: "Perfil atualizado com sucesso!",
  };
}
