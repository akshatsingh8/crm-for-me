"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { setPhoneVisibility } from "@/lib/settings";

export async function togglePhoneVisibilityAction(showPhones: boolean): Promise<{ showPhones: boolean }> {
  await requireAuth();
  const next = Boolean(showPhones);
  await setPhoneVisibility(next);
  revalidatePath("/", "layout");
  revalidatePath("/settings");
  revalidatePath("/clients");
  revalidatePath("/lead-calling");
  return { showPhones: next };
}
