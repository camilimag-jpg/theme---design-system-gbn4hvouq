import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  Cog,
  BarChart3,
  Link2,
  Laptop,
  Rocket,
  TrendingDown,
  Hand,
  Zap,
  Activity,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Brain,
  Search,
  PenTool,
  Wrench,
  PackageCheck,
  Repeat,
  ArrowRight,
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Target,
  Eye,
  Shield,
  TrendingUp,
  Users,
  Quote,
} from "lucide-react";
import heroImage from "@/assets/hero-automation.jpg";
import logoAsset from "@/assets/yesod-logo.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
});

// Apple-style easing curve for all motion.
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const services = [
  {
    icon: Cog,
    title: "Automação de Processos",
    desc: "Automatização de tarefas repetitivas com plataformas de integração, APIs, IA e fluxos personalizados.",
  },
  {
    icon: BarChart3,
    title: "Dashboards Inteligentes",
    desc: "Painéis de indicadores com dados em tempo real para acompanhamento e tomada de decisão.",
  },
  {
    icon: Link2,
    title: "Integração entre Sistemas",
    desc: "Conecte ERPs, CRMs, planilhas, bancos de dados e aplicações em um único fluxo automatizado.",
  },
  {
    icon: Laptop,
    title: "Ferramentas Sob Medida",
    desc: "Aplicações internas para operações, comercial, financeiro, RH e gestão.",
  },
  {
    icon: Rocket,
    title: "Consultoria em Automação",
    desc: "Mapeamento de processos e identificação de oportunidades para reduzir custos e aumentar produtividade.",
  },
];

const benefits = [
  { icon: TrendingDown, title: "Redução de custos" },
  { icon: Hand, title: "Menos trabalho manual" },
  { icon: Zap, title: "Mais produtividade" },
  { icon: Activity, title: "Dados em tempo real" },
  { icon: Scale, title: "Escalabilidade" },
  { icon: CheckCircle2, title: "Processos padronizados" },
  { icon: AlertTriangle, title: "Menos erros" },
  { icon: Brain, title: "Melhor tomada de decisão" },
];

const steps = [
  { icon: Search, title: "Diagnóstico", desc: "Entendimento do processo atual." },
  { icon: PenTool, title: "Planejamento", desc: "Desenho da solução ideal." },
  { icon: Wrench, title: "Desenvolvimento", desc: "Construção das automações." },
  { icon: PackageCheck, title: "Implantação", desc: "Entrega e treinamento." },
  { icon: Repeat, title: "Evolução", desc: "Acompanhamento contínuo." },
];

const projects = [
  { title: "Dashboard Executivo", desc: "KPIs em tempo real para diretoria." },
  { title: "Automação Comercial", desc: "Fluxo automático de leads e propostas." },
  { title: "Controle Financeiro", desc: "Integração entre sistemas financeiros." },
  { title: "Gestão Operacional", desc: "Ferramentas internas personalizadas." },
  { title: "Central de Indicadores", desc: "Monitoramento completo da empresa." },
];

const differentials = [
  { title: "Engenharia aplicada", desc: "Soluções projetadas com visão técnica." },
  { title: "Personalização", desc: "Cada cliente recebe uma solução exclusiva." },
  { title: "Escalabilidade", desc: "Projetos preparados para crescer." },
  { title: "Integrações modernas", desc: "Conexão entre múltiplos sistemas." },
  { title: "IA aplicada", desc: "Inteligência artificial sempre que agregar valor." },
  { title: "Suporte", desc: "Evolução contínua das soluções." },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-glass" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <img
            src={logoAsset.url}
            alt="Yesod Automation"
            className="h-12 w-auto rounded-md transition-transform duration-300 hover:scale-[1.03]"
          />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#sobre" className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">Sobre</a>
          <a href="#servicos" className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">Serviços</a>
          <a href="#processo" className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">Processo</a>
          <a href="#solucoes" className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">Soluções</a>
          <a href="#contato" className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">Contato</a>
        </nav>
        <a
          href="#contato"
          className="btn-premium inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
        >
          Fale conosco
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -40]);
  const imageY = useTransform(scrollY, [0, 600], [0, 60]);
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);
  return (
    <section id="top" className="relative overflow-hidden gradient-hero pt-32 pb-24">
      {/* Tech grid */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 tech-grid" />
        <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[color:var(--brand-blue)]/25 blur-3xl animate-ambient" />
        <div className="absolute top-40 -left-32 h-[360px] w-[360px] rounded-full bg-[color:var(--brand-cyan)]/20 blur-3xl animate-ambient-alt" />
        <div className="absolute right-[10%] top-[18%] h-24 w-24 rounded-2xl bg-[color:var(--brand-cyan)]/10 blur-xl rotate-12" />
        <div className="absolute left-[8%] bottom-[10%] h-32 w-32 rounded-full bg-[color:var(--brand-blue)]/10 blur-2xl" />
      </motion.div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ y: textY }}
          className="relative"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-cyan)]" />
            Engenharia de Automação • Dashboards • IA
          </div>
          {/* Glow behind title */}
          <div aria-hidden className="pointer-events-none absolute -left-8 top-16 -z-10 h-40 w-[70%] rounded-full bg-[color:var(--brand-blue)]/25 blur-3xl" />
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight title-sheen md:text-6xl">
            Automação Inteligente para{" "}
            <span className="text-gradient-brand">Empresas que Querem Crescer</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Eliminamos processos manuais, conectamos sistemas, criamos dashboards inteligentes
            e desenvolvemos ferramentas sob medida para transformar a operação do seu negócio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contato"
              className="btn-premium inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold"
            >
              Solicitar Diagnóstico
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#servicos"
              className="btn-premium-outline inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-foreground"
            >
              Conhecer Soluções
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 text-sm text-muted-foreground">
            <div>
              <div className="text-2xl font-bold text-foreground">+80%</div>
              tempo economizado
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">24/7</div>
              processos rodando
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">100%</div>
              soluções sob medida
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          style={{ y: imageY }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-3xl gradient-brand opacity-20 blur-3xl" />
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-elegant animate-float">
            <img
              src={heroImage}
              alt="Ilustração de automação empresarial, dashboards e integrações"
              width={1400}
              height={1200}
              className="h-auto w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  desc,
  children,
  center,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  desc?: string;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <section id={id} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className={`mb-14 max-w-2xl ${center ? "mx-auto text-center" : ""}`}
        >
          {eyebrow && (
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]">
              {eyebrow}
            </div>
          )}
          <h2 className="text-3xl font-bold tracking-tight title-sheen md:text-4xl">{title}</h2>
          {desc && <p className="mt-4 text-lg text-muted-foreground">{desc}</p>}
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="sobre"
      eyebrow="Nossa História"
      title="Toda transformação precisa de uma base sólida."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6 animate-reveal">
          <p className="text-lg leading-relaxed text-muted-foreground">
            A <span className="font-semibold text-[color:var(--brand-blue)]">Yesod</span> Automation nasceu da convicção de que a tecnologia só gera valor quando resolve problemas reais.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            O nome <span className="font-semibold text-[color:var(--brand-blue)]">Yesod</span> tem origem no hebraico e significa <strong className="text-foreground">fundamento, base ou alicerce</strong> — exatamente o que buscamos ser para nossos clientes.
          </p>
        </div>
        <div className="space-y-6 animate-reveal">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Mais do que desenvolver automações, dashboards ou integrações, nosso propósito é compreender a realidade de cada cliente e construir soluções que façam sentido para o seu negócio.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Cada processo automatizado, cada indicador criado e cada ferramenta desenvolvida tem um único objetivo: permitir que nossos clientes dediquem seu tempo ao que realmente importa enquanto a tecnologia cuida do resto.
          </p>
        </div>
      </div>
    </Section>
  );
}

const missionVisionValues = [
  {
    icon: Target,
    title: "Missão",
    highlight: "Transformar ideias em resultados por meio da tecnologia.",
    desc: "Atuamos como o alicerce que conecta estratégia e execução, desenvolvendo soluções inteligentes, práticas e personalizadas que simplificam processos, aumentam a produtividade e geram crescimento sustentável para nossos clientes.",
  },
  {
    icon: Eye,
    title: "Visão",
    highlight: "Ser a base tecnológica para empresas que desejam crescer de forma sustentável.",
    desc: "Queremos ser reconhecidos como parceiros estratégicos na transformação digital, entregando soluções que evoluem junto com os negócios e geram impacto duradouro.",
  },
];

const values = [
  {
    icon: Shield,
    title: "Solidez e Confiança",
    desc: "Construímos relações duradouras com transparência, responsabilidade e compromisso. Nosso papel é ser uma base segura para cada cliente.",
  },
  {
    icon: Zap,
    title: "Fazer Acontecer",
    desc: "Acreditamos que boas ideias só geram valor quando são colocadas em prática. Transformamos estratégia em ação.",
  },
  {
    icon: TrendingUp,
    title: "Crescimento Sustentável",
    desc: "Desenvolvemos soluções pensando no presente e no futuro, criando estruturas preparadas para acompanhar a evolução de cada negócio.",
  },
  {
    icon: Scale,
    title: "Ética como Alicerce",
    desc: "Todas as decisões são guiadas por princípios sólidos, respeito às pessoas e responsabilidade em cada entrega.",
  },
  {
    icon: Users,
    title: "Conexão e Parceria",
    desc: "Trabalhamos lado a lado com nossos clientes, entendendo seus desafios e construindo soluções que fortalecem relações de longo prazo.",
  },
];

function MissionVisionValues() {
  return (
    <Section
      eyebrow="Missão, Visão e Valores"
      title="O que nos guia todos os dias"
      center
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-2"
      >
        {missionVisionValues.map(({ icon: Icon, title, highlight, desc }) => (
          <motion.div
            key={title}
            variants={staggerItem}
            className="group card-premium relative overflow-hidden rounded-2xl p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-secondary text-[color:var(--brand-blue)] transition-colors group-hover:gradient-brand group-hover:text-white">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-foreground">{title}</h3>
            <p className="mb-3 text-base font-medium text-[color:var(--brand-blue)]">{highlight}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {values.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={staggerItem}
            className="card-premium rounded-2xl p-6"
          >
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-secondary text-[color:var(--brand-blue)]">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <h4 className="mb-2 text-base font-semibold text-foreground">{title}</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function ClosingQuote() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="card-premium relative rounded-3xl p-10 md:p-14">
          <Quote className="absolute left-8 top-8 h-10 w-10 text-[color:var(--brand-cyan)] opacity-30" />
          <blockquote className="relative z-10 text-center text-xl font-medium leading-relaxed text-foreground md:text-2xl">
            Na <span className="font-semibold text-[color:var(--brand-blue)]">Yesod</span> Automation, acreditamos que toda grande transformação começa com um alicerce sólido. Nossa missão é ser esse alicerce — a base tecnológica que conecta sua visão aos resultados reais.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <Section
      id="servicos"
      eyebrow="Serviços"
      title="Soluções completas para digitalizar sua operação"
      desc="Do diagnóstico à implantação, criamos automações que geram resultado."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {services.map(({ icon: Icon, title, desc }) => (
          <motion.div
            key={title}
            variants={staggerItem}
            className="group card-premium relative overflow-hidden rounded-2xl p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-secondary text-[color:var(--brand-blue)] transition-colors group-hover:gradient-brand group-hover:text-white">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Benefits() {
  return (
    <Section
      id="beneficios"
      eyebrow="Benefícios"
      title="O que sua empresa ganha com automação"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {benefits.map(({ icon: Icon, title }) => (
          <motion.div
            key={title}
            variants={staggerItem}
            className="card-premium flex items-center gap-3 rounded-xl p-5"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-[color:var(--brand-blue)]">
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <span className="text-sm font-medium text-foreground">{title}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Process() {
  return (
    <Section
      id="processo"
      eyebrow="Como funciona"
      title="Um processo claro, do diagnóstico à evolução"
    >
      <div className="relative">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 lg:grid-cols-5"
        >
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="card-premium relative rounded-2xl p-6 text-center"
            >
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl gradient-brand text-white shadow-glow">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-[color:var(--brand-blue)]">
                Etapa {i + 1}
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section
      id="solucoes"
      eyebrow="Soluções desenvolvidas"
      title="Exemplos de projetos que entregamos"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            variants={staggerItem}
            className="group card-premium relative overflow-hidden rounded-2xl p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-mono text-muted-foreground">0{i + 1}</span>
              <div className="h-8 w-8 rounded-full gradient-brand opacity-80 blur-[2px] transition-opacity group-hover:opacity-100" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">{p.title}</h3>
            <p className="text-sm text-muted-foreground">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Differentials() {
  return (
    <Section
      id="diferenciais"
      eyebrow="Diferenciais"
      title="Por que escolher a Yesod Automation"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-x-12 gap-y-8 md:grid-cols-2"
      >
        {differentials.map((d) => (
          <motion.div
            key={d.title}
            variants={staggerItem}
            className="flex gap-4 border-l-2 border-[color:var(--brand-cyan)]/60 pl-5"
          >
            <div>
              <h3 className="mb-1 text-lg font-semibold text-foreground">{d.title}</h3>
              <p className="text-sm text-muted-foreground">{d.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function CTA() {
  return (
    <section id="contato" className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl gradient-brand p-12 shadow-elegant md:p-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[color:var(--brand-cyan)]/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Vamos automatizar seu negócio?
          </h2>
          <p className="mt-5 text-lg text-white/80">
            Descubra como sua empresa pode economizar horas de trabalho todos os dias
            com soluções inteligentes e personalizadas.
          </p>
          <a
            href="mailto:camila@yesodautomation.com.br"
            className="btn-premium-outline mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[color:var(--brand-navy)]"
          >
            Solicitar Diagnóstico Gratuito
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border py-14 bg-gradient-to-b from-secondary/40 via-secondary/60 to-secondary/80">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/40 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoAsset.url}
              alt="Yesod Automation"
              className="h-14 w-auto rounded-md"
            />
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Engenharia de Automação • Dashboards • Integrações • Ferramentas Inteligentes
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Contato</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="mailto:camila@yesodautomation.com.br" className="inline-flex items-center gap-2 hover:text-foreground">
                <Mail className="h-4 w-4" /> camila@yesodautomation.com.br
              </a>
            </li>
            <li>
              <a href="https://wa.me/551153063212" className="inline-flex items-center gap-2 hover:text-foreground">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Redes</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#" className="inline-flex items-center gap-2 hover:text-foreground">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="inline-flex items-center gap-2 hover:text-foreground">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-border px-6 pt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Yesod Automation. Todos os direitos reservados.
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <About />
      <MissionVisionValues />
      <Services />
      <Benefits />
      <Process />
      <Projects />
      <Differentials />
      <ClosingQuote />
      <CTA />
      <Footer />
    </main>
  );
}
