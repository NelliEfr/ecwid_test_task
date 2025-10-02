import { z } from "zod";

const EnvSchema = z.object({
  VITE_ECWID_STORE_ID: z.string().min(1),
  VITE_ECWID_PUBLIC_TOKEN: z.string().startsWith("public_"),
});

const parsed = EnvSchema.parse(import.meta.env);

export const ECWID_CONFIG = {
  storeId: parsed.VITE_ECWID_STORE_ID,
  publicToken: parsed.VITE_ECWID_PUBLIC_TOKEN,
};
