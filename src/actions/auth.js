"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { loginSchema, registerSchema } from "@/validations/auth";
import { createUser, findUserByEmail } from "@/services/users";
import { createSession } from "@/lib/session";
import { cookies } from "next/headers";

export async function login(prevState, formData) {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");
  const email = typeof rawEmail === "string" ? rawEmail : "";

  const result = loginSchema.safeParse({
    email: rawEmail,
    password: rawPassword,
  });

  if (!result.success) {
    return {
      errors: z.flattenError(result.error).fieldErrors,
      values: { email },
    };
  }

  const user = await findUserByEmail(result.data.email);
  const passwordMatches =
    user && await bcrypt.compare(result.data.password, user.password_hash);

  if (!passwordMatches || !user.is_active) {
    return {
      message: "E-mail ou senha inválidos.",
      values: { email },
    };
  }

  await createSession(user.id);
  redirect("/");
}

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

export async function logout() {
  (await cookies()).delete("reciclatech_session");
  redirect("/");
}
