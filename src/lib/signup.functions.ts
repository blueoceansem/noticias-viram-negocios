import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const signupSchema = z.object({
  nome: z.string().trim().min(1).max(200),
  whatsapp: z.string().trim().min(14).max(30),
  bancario: z.enum(["Sim", "Não"]),
  utm_source: z.string().max(512),
  utm_medium: z.string().max(512),
  utm_campaign: z.string().max(512),
  utm_content: z.string().max(512),
});

export const submitSignup = createServerFn({ method: "POST" })
  .inputValidator(signupSchema)
  .handler(async ({ data }) => {
    const response = await fetch("https://hook.us1.make.com/6fqgnhg2iaquho7ky4fvb5s3bdce1jov", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Falha no envio da inscrição");
    return { ok: true };
  });
