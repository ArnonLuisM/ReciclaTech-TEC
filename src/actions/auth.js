"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { registerSchema } from "@/validations/auth";
import { createUser } from "@/services/users";

export async function register(prevState, formData) {
  const data = Object.fromEntries(formData);
  const { password: _, ...values } = data; // dados para repreencher o form, sem a senha

  const result = registerSchema.safeParse(data);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const { password, ...rest } = result.data;
  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await createUser({ ...rest, passwordHash });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return { errors: { email: ["E-mail já cadastrado"] }, values };
    }
    throw error;
  }

  redirect("/login?cadastro=ok");
}