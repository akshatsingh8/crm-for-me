import "server-only";

import { cookies } from "next/headers";

const PHONE_VISIBILITY_COOKIE = "crm-show-phones";

export async function getPhoneVisibility(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(PHONE_VISIBILITY_COOKIE)?.value === "1";
}

export async function setPhoneVisibility(showPhones: boolean): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(PHONE_VISIBILITY_COOKIE, showPhones ? "1" : "0", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
