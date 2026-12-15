import { z } from "zod";

export const reservationSchema = z.object({
  deviceId: z.coerce.number().int().positive("Produto inválido"),
  purpose: z.string().trim().max(1000, "O texto é muito longo").optional().default(""),
});
