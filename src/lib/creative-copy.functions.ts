import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const Input = z.object({
  titulo: z.string().max(200),
  texto: z.string().max(1000),
  cta: z.string().max(100),
  foco: z.string().max(50),
  ebook: z.string().max(200),
  publico: z.string().min(2).max(200),
});

export type CopyVariacao = { titulo: string; texto: string; cta: string };

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["variacoes"],
  properties: {
    variacoes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["titulo", "texto", "cta"],
        properties: { titulo: { type: "string" }, texto: { type: "string" }, cta: { type: "string" } },
      },
    },
  },
};

export const gerarVariacoesCopy = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => Input.parse(d))
  .handler(async ({ data, context }): Promise<{ variacoes: CopyVariacao[]; error?: string }> => {
    const { data: role } = await context.supabase
      .from("user_roles").select("role").eq("user_id", context.userId).eq("role", "admin").maybeSingle();
    if (!role) throw new Error("Apenas administradores.");
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const instructions =
      "Você é redator publicitário do FitPower, app de assinatura com eBooks de corrida, plano de treino do sofá aos 5km, lista de compras saudáveis e certificado de 5km. " +
      "Preços reais: R$ 9,90/mês ou R$ 99,00/ano. Escreva em português do Brasil, falando com 'você', tom motivador, um benefício por anúncio. " +
      "Nunca prometa perda de peso, dieta ou resultados médicos, não cite marcas de terceiros e não invente funcionalidades nem preços.";
    const prompt = `Crie 3 variações de copy de anúncio para o público: "${data.publico}".
Foco: ${data.foco}. eBook: ${data.ebook || "biblioteca completa"}.
Criativo base — Título: ${data.titulo}\nTexto: ${data.texto}\nCTA: ${data.cta}
Cada variação: título até 60 caracteres, texto até 220 caracteres, CTA até 25 caracteres, ângulos diferentes entre si.`;
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions,
        input: prompt,
        reasoning: { effort: "low" },
        text: { format: { type: "json_schema", name: "variacoes", schema, strict: true } },
      });
      let out = "";
      for await (const ev of stream) {
        if (ev.type === "response.output_text.delta") out += ev.delta;
      }
      const parsed = JSON.parse(out) as { variacoes: CopyVariacao[] };
      return { variacoes: parsed.variacoes.slice(0, 3) };
    } catch (e) {
      console.error("gerarVariacoesCopy", e);
      if (e instanceof GatewayError && e.httpStatus === 402) return { variacoes: [], error: "Créditos de IA esgotados." };
      if (e instanceof GatewayError && e.httpStatus === 429) return { variacoes: [], error: "Muitas solicitações, tente em instantes." };
      return { variacoes: [], error: "Não foi possível gerar as variações agora." };
    }
  });
