import sofa from "@/assets/creatives/capa_sofa_5km_praca_square_v2.jpg";
import alicerce from "@/assets/creatives/capa_alicerce_pista_landscape_v2.jpg";
import respiracao from "@/assets/creatives/capa_respiracao_casa_portrait_v2.jpg";

export type Criativo = {
  id: string;
  foco: "Assinatura" | "eBook";
  formato: string;
  imagem: string;
  titulo: string;
  texto: string;
  cta: string;
  ebook: string;
};

export const CRIATIVOS: Criativo[] = [
  { id: "c1", foco: "Assinatura", formato: "Quadrado 1:1", imagem: sofa,
    ebook: "",
    titulo: "Do sofá aos 5km em 30 dias",
    texto: "Você não precisa já ser corredor. O FitPower te guia com um plano de 4 semanas, 12 treinos e um timer que avisa a hora de correr e de caminhar. Tudo por R$ 9,90/mês.",
    cta: "Comece hoje" },
  { id: "c2", foco: "Assinatura", formato: "Horizontal 1.91:1", imagem: alicerce,
    ebook: "",
    titulo: "Uma assinatura. Tudo liberado.",
    texto: "Biblioteca completa de eBooks, plano de treinos, gráficos de evolução e certificado dos seus primeiros 5km. Sem pagar à parte por nada.",
    cta: "Ver planos" },
  { id: "c3", foco: "Assinatura", formato: "Vertical 4:5", imagem: respiracao,
    ebook: "",
    titulo: "Comer melhor começa na lista de compras",
    texto: "Monte sua lista de compras saudáveis com produtos sugeridos por categoria e marque o que já está no carrinho. Correr e se alimentar bem, no mesmo app.",
    cta: "Montar minha lista" },
  { id: "c4", foco: "Assinatura", formato: "Quadrado 1:1", imagem: sofa,
    ebook: "",
    titulo: "Seu primeiro certificado de 5km",
    texto: "Treine no seu ritmo, acompanhe cada sessão e, ao completar o plano, receba o certificado digital da sua conquista. Você vai querer mostrar para todo mundo.",
    cta: "Quero o meu" },
  { id: "c5", foco: "Assinatura", formato: "Horizontal 1.91:1", imagem: alicerce,
    ebook: "",
    titulo: "Anual: 2 meses grátis",
    texto: "No plano anual você paga R$ 99,00 por ano — o equivalente a R$ 8,25/mês. Um ano inteiro de treinos, leitura e evolução.",
    cta: "Assinar o anual" },
  { id: "c6", foco: "Assinatura", formato: "Vertical 9:16 (Stories)", imagem: respiracao,
    ebook: "",
    titulo: "Sem desculpa de tempo",
    texto: "Treinos curtos, guiados e com aviso sonoro. Você só aperta o play e segue. Seu progresso fica salvo e a sequência te motiva a voltar amanhã.",
    cta: "Dar o play" },
  { id: "c7", foco: "eBook", formato: "Quadrado 1:1", imagem: sofa,
    ebook: "Do Sofá aos 5km",
    titulo: "eBook: Do Sofá aos 5km",
    texto: "O passo a passo para quem nunca correu: como começar, quanto correr, quando descansar. Leia agora e já treine com o plano do app.",
    cta: "Ler a prévia grátis" },
  { id: "c8", foco: "eBook", formato: "Horizontal 1.91:1", imagem: alicerce,
    ebook: "Alicerce do corredor",
    titulo: "eBook: Alicerce do corredor",
    texto: "Postura, aquecimento e fortalecimento para correr com mais conforto. A base que faltava para você evoluir com segurança.",
    cta: "Ler a prévia grátis" },
  { id: "c9", foco: "eBook", formato: "Vertical 4:5", imagem: respiracao,
    ebook: "Respiração na corrida",
    titulo: "eBook: Respiração na corrida",
    texto: "Perdeu o fôlego nos primeiros minutos? Aprenda a respirar no ritmo da passada e corra mais leve, até em casa.",
    cta: "Ler a prévia grátis" },
  { id: "c10", foco: "eBook", formato: "Quadrado 1:1", imagem: alicerce,
    ebook: "",
    titulo: "3 eBooks. Um só preço.",
    texto: "Leia toda a biblioteca FitPower por R$ 9,90/mês — e receba os novos títulos assim que saírem. Comece pela prévia gratuita de qualquer eBook.",
    cta: "Ver a biblioteca" },
];
