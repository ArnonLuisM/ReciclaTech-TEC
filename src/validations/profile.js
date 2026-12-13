import { z } from "zod";

export const profileSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Informe seu nome")
    .max(100, "Nome muito longo"),

  street: z.string()
    .trim()
    .min(1, "Informe a rua")
    .max(255, "Rua muito longa"),

  number: z.string()
    .trim()
    .min(1, "Informe o número")
    .max(10, "Número muito longo"),

  complement: z.string()
    .trim()
    .max(255)
    .optional()
    .transform((v) => v || undefined),

  city: z.string()
    .trim()
    .min(1, "Informe a cidade")
    .max(100, "Cidade muito longa"),

  state: z.string()
    .trim()
    .length(2, "Informe a sigla do seu estado"),

  zipcode: z.string()
    .trim()
    .min(1, "Informe o CEP")
    .regex(/^\d{5}-\d{3}$/, "Informe o CEP no formato 00000-000"),
});