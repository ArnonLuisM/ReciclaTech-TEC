import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Informe seu nome")
    .max(100, "Nome muito longo"),

  email: z
    .email("E-mail inválido")
    .max(150, "E-mail muito longo"),

  password: z
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{6,}$/,
    "A senha deve conter pelo menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial"),

  street: z
    .string()
    .trim()
    .min(1, "Informe a rua")
    .max(255, "Rua muito longa"),

number: z
    .string()
    .trim()
    .min(1, "Informe o número")
    .max(10, "Número muito longo"),

  complement: z
    .string()
    .trim()
    .max(255)
    .optional()
    .transform((v) => v || undefined),

  city: z
    .string()
    .trim()
    .min(1, "Informe a cidade")
    .max(100, "Cidade muito longa"),
                    
  state: z
    .string()
    .trim()
    .length(2, "Informe a sigla do seu estado"),

  zipcode: z
    .string()
    .trim()
    .min(1, "Informe o CEP")
    .regex(/^\d{5}-\d{3}$/, "Informe o CEP no formato 00000-000"),
});

export const loginSchema = z.object({
  email: z
    .email("E-mail inválido"),

  password: z
    .string()
    .min(1, "Informe a senha"),
});