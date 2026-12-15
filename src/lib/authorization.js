import "server-only";

import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { findUserById } from "@/services/users";

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const user = await findUserById(session.userId);
  if (!user || !user.is_active) return null;
  return { id: user.id, name: user.name, role: user.role };
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");
  return user;
}

export async function getActionUser() {
  const session = await getSession();
  if (!session) return null;
  const user = await findUserById(session.userId);
  if (!user || !user.is_active) return null;
  return { id: user.id, role: user.role, name: user.name };
}
