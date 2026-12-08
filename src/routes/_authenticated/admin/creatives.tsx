import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CRIATIVOS } from "@/lib/admin-creatives";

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
  return (
    <div className="pb-8">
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
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
