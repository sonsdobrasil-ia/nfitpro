import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Download, Sparkles, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { gerarVariacoesCopy, type CopyVariacao } from "@/lib/creative-copy.functions";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CRIATIVOS, type Criativo } from "@/lib/admin-creatives";

const PUBLICOS = ["Iniciantes sedentários", "Mães que querem tempo para si", "Pessoas 40+", "Quem já corre e quer evoluir", "Quem quer comer melhor"];

export const Route = createFileRoute("/_authenticated/admin/creatives")({
  head: () => ({ meta: [{ title: "Criativos — Admin FitPower" }, { name: "robots", content: "noindex" }] }),
  component: CreativesPage,
});

function CreativesPage() {
  const [filtro, setFiltro] = useState<"Todos" | "Assinatura" | "eBook">("Todos");
  const lista = CRIATIVOS.filter((c) => filtro === "Todos" || c.foco === filtro);
  const copiar = async (t: string) => {
    await navigator.clipboard.writeText(t);
    toast.success("Texto copiado");
  };
  const [publico, setPublico] = useState(PUBLICOS[0] ?? "");
  return (
    <div className="pb-8">
      <div className="mb-4 rounded-2xl border bg-card p-4">
        <label htmlFor="publico" className="text-sm font-semibold">Público das variações</label>
        <div className="flex gap-2 flex-wrap mt-2">
          {PUBLICOS.map((p) => (
            <Button key={p} size="sm" variant={publico === p ? "secondary" : "ghost"} onClick={() => setPublico(p)}>{p}</Button>
          ))}
        </div>
        <Input id="publico" className="mt-2" value={publico} onChange={(e) => setPublico(e.target.value)} placeholder="Ou descreva outro público" />
      </div>
      <div className="flex gap-2 mb-4 flex-wrap">
        {(["Todos", "Assinatura", "eBook"] as const).map((f) => (
          <Button key={f} size="sm" variant={filtro === f ? "default" : "outline"} onClick={() => setFiltro(f)}>
            {f}
          </Button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {lista.map((c) => {
          const full = `${c.titulo}\n\n${c.texto}\n\n👉 ${c.cta}`;
          return (
            <article key={c.id} className="rounded-2xl border bg-card overflow-hidden shadow-sm flex flex-col">
              <img src={c.imagem} alt={c.titulo} className="w-full aspect-square object-cover bg-muted" loading="lazy" />
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <span className="rounded-full bg-primary/10 text-primary px-2 py-0.5">{c.foco}</span>
                  <span>{c.formato}</span>
                </div>
                <h3 className="font-bold">{c.titulo}</h3>
                <p className="text-sm text-muted-foreground flex-1">{c.texto}</p>
                <p className="text-sm font-semibold text-primary">{c.cta}</p>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => copiar(full)}>
                    <Copy className="size-4" /> Copiar texto
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={c.imagem} download={`fitpower_${c.id}.jpg`}>
                      <Download className="size-4" /> Imagem
                    </a>
                  </Button>
                </div>
                <Variacoes criativo={c} publico={publico} onCopy={copiar} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Variacoes({ criativo, publico, onCopy }: { criativo: Criativo; publico: string; onCopy: (t: string) => void }) {
  const gerar = useServerFn(gerarVariacoesCopy);
  const [loading, setLoading] = useState(false);
  const [grupos, setGrupos] = useState<{ publico: string; itens: CopyVariacao[] }[]>([]);
  const run = async () => {
    if (publico.trim().length < 2) return toast.error("Informe o público");
    setLoading(true);
    try {
      const r = await gerar({ data: { titulo: criativo.titulo, texto: criativo.texto, cta: criativo.cta, foco: criativo.foco, ebook: criativo.ebook, publico: publico.trim() } });
      if (r.error) toast.error(r.error);
      else setGrupos((g) => [{ publico: publico.trim(), itens: r.variacoes }, ...g]);
    } catch {
      toast.error("Não foi possível gerar as variações agora.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="pt-3 border-t mt-2 flex flex-col gap-3">
      <Button size="sm" onClick={run} disabled={loading}>
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        {loading ? "Gerando…" : "Gerar variações com IA"}
      </Button>
      {grupos.map((g, gi) => (
        <div key={gi} className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-muted-foreground">Para: {g.publico}</p>
          {g.itens.map((v, i) => (
            <div key={i} className="rounded-xl bg-muted/50 p-3 text-sm">
              <p className="font-semibold">{v.titulo}</p>
              <p className="text-muted-foreground mt-1">{v.texto}</p>
              <div className="flex items-center justify-between gap-2 mt-2">
                <span className="font-semibold text-primary">{v.cta}</span>
                <Button size="sm" variant="ghost" onClick={() => onCopy(`${v.titulo}\n\n${v.texto}\n\n👉 ${v.cta}`)} aria-label="Copiar variação">
                  <Copy className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
