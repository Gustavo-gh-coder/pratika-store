import React from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ShieldCheck,
  MessageCircle,
  PackageCheck,
  Heart,
  Star,
  Truck,
  Sparkles,
  Smartphone,
  Boxes,
  Cable,
  Headphones,
  CheckCircle2,
  Menu,
} from "lucide-react";

const products = [
  {
    icon: Smartphone,
    name: "Kit Privacidade iPhone 11",
    description:
      "Película 3D privacidade + capinha transparente anti-spy. Mais proteção, privacidade e visual limpo para o seu celular.",
    price: "R$ 39,90",
    badge: "Mais vendido",
    tag: "Pronta entrega",
  },
  {
    icon: Headphones,
    name: "Suporte dobrável para celular",
    description:
      "Compacto, discreto e ideal para estudar, assistir vídeos ou organizar sua mesa.",
    price: "R$ 24,90",
    badge: "Útil no dia a dia",
    tag: "Produto conferido",
  },
  {
    icon: Boxes,
    name: "Organizador compacto",
    description:
      "Uma solução simples para manter pequenos itens protegidos e sempre à mão.",
    price: "R$ 19,90",
    badge: "Prático",
    tag: "Boa escolha",
  },
  {
    icon: Cable,
    name: "Cabo reforçado",
    description:
      "Resistente, bonito e pensado para acompanhar sua rotina sem complicação.",
    price: "R$ 29,90",
    badge: "Selecionado",
    tag: "Estoque limitado",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Produtos selecionados",
    text: "Itens escolhidos com atenção para entregar utilidade real.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento direto",
    text: "Comunicação simples, rápida e sem enrolação.",
  },
  {
    icon: Truck,
    title: "Envio ou retirada",
    text: "Entrega combinada de forma clara e segura.",
  },
  {
    icon: PackageCheck,
    title: "Embalagem cuidada",
    text: "Pedido preparado com carinho, capricho e organização.",
  },
];

const reviews = [
  "Produto chegou bem embalado e igual ao anúncio.",
  "Atendimento rápido e muito educado.",
  "Gostei da apresentação da loja, passa bastante confiança.",
  "Comprei o kit para iPhone 11 e veio certinho.",
];

function LogoMark({ small = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative grid place-items-center rounded-2xl border border-[#d7ad55]/40 bg-[#111]/90 shadow-[0_0_35px_rgba(215,173,85,0.16)] ${
          small ? "h-10 w-10" : "h-14 w-14"
        }`}
      >
        <span
          className={`font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#fff0bd] via-[#d7ad55] to-[#8a6120] ${
            small ? "text-2xl" : "text-4xl"
          }`}
        >
          P
        </span>
      </div>
      <div className="leading-none">
        <p className={`${small ? "text-lg" : "text-2xl"} font-bold tracking-[0.26em] text-white`}>
          PRATIKA
        </p>
        <p className="mt-1 text-xs tracking-[0.62em] text-[#d7ad55]">STORE</p>
      </div>
    </div>
  );
}

function GoldButton({ children, icon: Icon, variant = "solid" }) {
  const isSolid = variant === "solid";
  return (
    <button
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
        isSolid
          ? "bg-gradient-to-r from-[#bb8a34] via-[#e2bd68] to-[#f4d889] text-black shadow-[0_18px_55px_rgba(215,173,85,0.24)] hover:scale-[1.03]"
          : "border border-[#d7ad55]/45 bg-white/[0.03] text-white hover:border-[#d7ad55] hover:bg-[#d7ad55]/10"
      }`}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#d7ad55]">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-8 text-zinc-400 md:text-lg">{subtitle}</p>}
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07080a] text-white selection:bg-[#d7ad55] selection:text-black">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[-10%] top-[-10%] h-[36rem] w-[36rem] rounded-full bg-[#d7ad55]/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[#d7ad55]/8 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_35%),linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_100%,72px_72px,72px_72px]" />
      </div>

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#07080a]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <LogoMark small />
          <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a className="hover:text-[#d7ad55]" href="#inicio">Início</a>
            <a className="hover:text-[#d7ad55]" href="#produtos">Produtos</a>
            <a className="hover:text-[#d7ad55]" href="#beneficios">Benefícios</a>
            <a className="hover:text-[#d7ad55]" href="#avaliacoes">Avaliações</a>
            <a className="hover:text-[#d7ad55]" href="#contato">Contato</a>
          </div>
          <div className="hidden md:block">
            <GoldButton icon={ShoppingBag}>Ver produtos</GoldButton>
          </div>
          <button className="rounded-full border border-white/10 p-3 text-white md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      <section id="inicio" className="relative z-10 px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d7ad55]/30 bg-[#d7ad55]/10 px-4 py-2 text-sm text-[#f3d68a]">
              <Sparkles className="h-4 w-4" />
              Loja online de utilidades e acessórios selecionados
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-white md:text-7xl">
              Produtos práticos, bonitos e úteis para facilitar sua rotina.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-350 md:text-xl">
              Na Pratika Store, cada detalhe é pensado para entregar praticidade, confiança e uma experiência de compra mais cuidadosa do início ao fim.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <GoldButton icon={ShoppingBag}>Ver produtos</GoldButton>
              <GoldButton icon={MessageCircle} variant="outline">Falar no WhatsApp</GoldButton>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {["Compra segura", "Atendimento rápido", "Produtos selecionados", "Embalagem com cuidado"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-zinc-300 shadow-2xl backdrop-blur">
                  <CheckCircle2 className="mb-3 h-4 w-4 text-[#d7ad55]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-full bg-[#d7ad55]/20 blur-[90px]" />
            <div className="relative mx-auto aspect-square max-w-[560px] rounded-full border border-[#d7ad55]/50 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 shadow-[0_35px_100px_rgba(0,0,0,0.6)]">
              <div className="grid h-full place-items-center rounded-full border border-[#d7ad55]/60 bg-[#08090b] shadow-[inset_0_0_80px_rgba(215,173,85,0.08)]">
                <div className="text-center">
                  <div className="mx-auto mb-7 grid h-32 w-32 place-items-center rounded-[2rem] border border-[#d7ad55]/40 bg-black shadow-[0_0_60px_rgba(215,173,85,0.18)] md:h-40 md:w-40">
                    <span className="bg-gradient-to-br from-[#fff1b7] via-[#d7ad55] to-[#875a18] bg-clip-text text-8xl font-black text-transparent md:text-9xl">P</span>
                  </div>
                  <p className="text-4xl font-bold tracking-[0.28em] md:text-5xl">PRATIKA</p>
                  <p className="mt-4 tracking-[0.72em] text-[#d7ad55]">STORE</p>
                  <ShoppingBag className="mx-auto mt-10 h-12 w-12 text-[#d7ad55]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="beneficios" className="relative z-10 border-y border-white/10 bg-white/[0.025] px-5 py-10 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-[#0b0c0f]/80 p-6 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#d7ad55]/35">
              <Icon className="mb-5 h-7 w-7 text-[#d7ad55]" />
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="produtos" className="relative z-10 px-5 py-24 md:px-8">
        <SectionTitle
          eyebrow="Catálogo inicial"
          title="Produtos em destaque"
          subtitle="Itens úteis, bem apresentados e escolhidos para deixar sua rotina mais simples, organizada e segura."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map(({ icon: Icon, name, description, price, badge, tag }) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0d10] shadow-[0_22px_80px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-2 hover:border-[#d7ad55]/45"
            >
              <div className="relative grid aspect-[1.1] place-items-center bg-[radial-gradient(circle_at_center,rgba(215,173,85,0.20),transparent_55%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
                <span className="absolute left-4 top-4 rounded-full border border-[#d7ad55]/30 bg-black/50 px-3 py-1 text-xs font-medium text-[#f1d38a] backdrop-blur">{badge}</span>
                <button className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/40 p-2 text-zinc-300 transition hover:text-[#d7ad55]">
                  <Heart className="h-4 w-4" />
                </button>
                <div className="grid h-24 w-24 place-items-center rounded-3xl border border-[#d7ad55]/40 bg-black/50 shadow-[0_0_50px_rgba(215,173,85,0.16)]">
                  <Icon className="h-12 w-12 text-[#d7ad55]" />
                </div>
              </div>
              <div className="p-6">
                <p className="mb-3 inline-flex rounded-full bg-[#d7ad55]/10 px-3 py-1 text-xs text-[#e8c46f]">{tag}</p>
                <h3 className="text-xl font-semibold text-white">{name}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-400">{description}</p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-2xl font-bold text-white">{price}</p>
                  <button className="rounded-full border border-[#d7ad55]/35 px-4 py-2 text-sm font-semibold text-[#d7ad55] transition hover:bg-[#d7ad55] hover:text-black">Ver item</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#d7ad55]">Nossa essência</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Por que comprar na Pratika Store?</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-350">
              Não queremos ser apenas mais uma loja online. A Pratika Store nasceu para entregar produtos úteis, com boa apresentação, atendimento cuidadoso e uma experiência simples, segura e agradável.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              ["Praticidade", "Produtos que resolvem pequenas necessidades do dia a dia."],
              ["Confiança", "Comunicação clara e produtos conferidos antes da entrega."],
              ["Cuidado", "Embalagem, agradecimento e pós-venda pensados no cliente."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-black/25 p-6">
                <h3 className="text-xl font-semibold text-[#d7ad55]">{title}</h3>
                <p className="mt-2 text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionTitle
              eyebrow="Experiência do cliente"
              title="Cada pedido é preparado com cuidado"
              subtitle="Do primeiro contato até o recebimento do produto, buscamos entregar uma experiência que passe confiança, carinho e profissionalismo."
            />
          </div>
          <motion.div
            initial={{ opacity: 0, rotate: -1, y: 24 }}
            whileInView={{ opacity: 1, rotate: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-[#d7ad55]/45 bg-[#07080a] p-8 shadow-[0_35px_100px_rgba(0,0,0,0.55)]"
          >
            <div className="rounded-[1.5rem] border border-[#d7ad55]/50 p-8 text-center">
              <LogoMark />
              <div className="mx-auto my-8 h-px max-w-md bg-gradient-to-r from-transparent via-[#d7ad55] to-transparent" />
              <Heart className="mx-auto mb-3 h-6 w-6 fill-[#d7ad55] text-[#d7ad55]" />
              <h3 className="bg-gradient-to-r from-[#fff1bd] via-[#d7ad55] to-[#9e722a] bg-clip-text text-5xl font-serif text-transparent md:text-6xl">
                Obrigado
              </h3>
              <p className="mt-1 font-serif text-3xl italic text-white md:text-4xl">pela sua compra!</p>
              <p className="mx-auto mt-8 max-w-xl text-left leading-8 text-zinc-300 md:text-center">
                Sua confiança na <span className="font-semibold text-[#d7ad55]">Pratika Store</span> é muito importante para nós. Preparamos seu pedido com carinho e esperamos que sua experiência seja incrível do início ao fim.
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white/[0.035] p-5 text-left">
                  <p className="font-semibold text-[#d7ad55]">Esperamos te ver novamente em breve.</p>
                  <p className="mt-2 text-sm text-zinc-400">Será um prazer ter você de volta.</p>
                </div>
                <div className="rounded-2xl bg-white/[0.035] p-5 text-left">
                  <p className="font-semibold text-[#d7ad55]">Deixe sua avaliação.</p>
                  <p className="mt-2 text-sm text-zinc-400">Ela nos ajuda a continuar melhorando.</p>
                </div>
              </div>
              <p className="mt-9 font-serif text-2xl italic text-white">Com carinho,</p>
              <p className="mt-3 tracking-[0.46em] text-[#d7ad55]">EQUIPE PRATIKA STORE</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="avaliacoes" className="relative z-10 px-5 py-24 md:px-8">
        <SectionTitle
          eyebrow="Avaliações"
          title="Confiança construída nos detalhes"
          subtitle="Comentários simples e reais, do jeito que uma loja bem cuidada deve conquistar."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-4">
          {reviews.map((review) => (
            <div key={review} className="rounded-3xl border border-white/10 bg-[#0c0d10] p-6 shadow-2xl">
              <div className="mb-4 flex gap-1 text-[#d7ad55]">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="leading-7 text-zinc-300">“{review}”</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="relative z-10 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-[#d7ad55]/35 bg-[radial-gradient(circle_at_top,rgba(215,173,85,0.18),transparent_45%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-8 text-center shadow-[0_30px_120px_rgba(215,173,85,0.12)] md:p-16">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Escolha produtos que facilitam sua rotina.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Veja os itens disponíveis e compre com uma loja que se preocupa com cada detalhe.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <GoldButton icon={ShoppingBag}>Ver catálogo</GoldButton>
            <GoldButton icon={MessageCircle} variant="outline">Chamar no WhatsApp</GoldButton>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <LogoMark small />
            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Utilidades, acessórios e soluções práticas para o dia a dia.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-zinc-400 sm:grid-cols-4 md:text-right">
            <a href="#produtos" className="hover:text-[#d7ad55]">Produtos</a>
            <a href="#contato" className="hover:text-[#d7ad55]">Atendimento</a>
            <a href="#" className="hover:text-[#d7ad55]">Política de troca</a>
            <a href="#contato" className="hover:text-[#d7ad55]">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
