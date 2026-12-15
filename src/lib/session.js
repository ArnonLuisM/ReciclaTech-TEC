import "server-only";

import { cookies } from "next/headers";
import { errors, SignJWT, jwtVerify } from "jose";

const COOKIE_NAME = "reciclatech_session";
const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET precisa estar configurado para autenticar usuários.");
  }

  const key = new TextEncoder().encode(secret);
  if (key.byteLength < 32) {
    throw new Error("SESSION_SECRET precisa ter pelo menos 32 bytes.");
  }

  return key;
}

export async function createSession(userId) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);
  const token = await new SignJWT({ userId: String(userId) })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(getSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });
}

export async function deleteSession() {
  (await cookies()).delete(COOKIE_NAME);
}

export async function getSession() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });

    if (typeof payload.userId !== "string" || !payload.userId) {
      return null;
    }

    return { userId: payload.userId };
  } catch (error) {
    if (error instanceof errors.JOSEError) {
      return null;
    }
    throw error;
  }
}
