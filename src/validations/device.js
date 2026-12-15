import { z } from "zod";

export const deviceSchema = z.object({
  deviceType: z.string().trim().min(2, "Informe o nome do produto").max(100, "O nome pode ter até 100 caracteres"),
  description: z.string().trim().min(10, "Descreva o produto com pelo menos 10 caracteres").max(5000),
  category: z.string().trim().min(2, "Selecione uma categoria").max(100),
  condition: z.enum(["novo", "bom", "funcional", "com_defeito", "para_pecas"], { error: "Selecione o estado de conservação" }),
  city: z.string().trim().min(2, "Informe a cidade").max(150),
  additionalInfo: z.string().trim().max(2000).optional().default(""),
});

export const adminDeviceSchema = deviceSchema.extend({
  status: z.enum(["available", "reserved", "donated", "inactive"]),
});
