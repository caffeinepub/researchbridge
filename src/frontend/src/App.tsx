import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import {
  AlertCircle,
  ArrowRight,
  Atom,
  BarChart3,
  Battery,
  Brain,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Loader2,
  Menu,
  Microscope,
  Network,
  Rocket,
  Scale,
  Search,
  Shield,
  Wind,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { OrgType } from "./backend.d";
import { useAddToWaitlist, useIsOnWaitlist } from "./hooks/useQueries";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function Navbar({ onJoinClick }: { onJoinClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Problem", id: "problem" },
    { label: "Services", id: "services" },
    { label: "Why Us", id: "why-us" },
    { label: "Join", id: "waitlist" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center glow-teal-sm">
            <Atom className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            Research<span className="text-primary">Bridge</span>
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <li key={l.id}>
              <button
                type="button"
                data-ocid={`nav.link.${i + 1}`}
                onClick={() => scrollTo(l.id)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <Button
          data-ocid="nav.primary_button"
          onClick={onJoinClick}
          className="hidden md:flex bg-primary/10 border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 glow-teal-sm text-sm"
          variant="outline"
        >
          Join Waitlist <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
        </Button>

        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-6 pb-5 pt-2 flex flex-col gap-4"
          >
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  scrollTo(l.id);
                  setMenuOpen(false);
                }}
                className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </button>
            ))}
            <Button
              onClick={() => {
                onJoinClick();
                setMenuOpen(false);
              }}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-fit"
            >
              Join Waitlist
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ onCTAClick }: { onCTAClick: (type: OrgType) => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-background/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge
            variant="outline"
            className="mb-6 border-primary/40 text-primary bg-primary/10 text-xs font-body tracking-widest uppercase px-4 py-1.5"
          >
            McKinsey + Upwork for Deep Tech Research
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-6"
        >
          Where Deep Tech Research
          <br />
          <span className="gradient-text">Meets Industry Execution</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The Research Product Manager + Marketplace. We remove discovery,
          contracting, and execution friction between corporations and the
          world&apos;s best research labs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            data-ocid="hero.primary_button"
            size="lg"
            onClick={() => onCTAClick(OrgType.company)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold px-8 py-6 text-base glow-teal transition-all duration-200 hover:scale-[1.02]"
          >
            <Building2 className="mr-2 w-5 h-5" /> I&apos;m a Company
          </Button>
          <Button
            data-ocid="hero.secondary_button"
            size="lg"
            variant="outline"
            onClick={() => onCTAClick(OrgType.lab)}
            className="border-primary/40 text-primary hover:bg-primary/10 font-body font-semibold px-8 py-6 text-base transition-all duration-200 hover:scale-[1.02]"
          >
            <Microscope className="mr-2 w-5 h-5" /> I&apos;m a Lab
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground font-body"
        >
          {[
            { label: "No dominant global platform exists yet" },
            {
              prefix: "Industries",
              label: "Pharma · Semiconductors · Defense · AI",
            },
            {
              prefix: "Friction Removed",
              label: "Discovery + Contracting + Execution",
            },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
              <span>
                {item.prefix && (
                  <span className="text-foreground font-medium">
                    {item.prefix}:{" "}
                  </span>
                )}
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function ProblemSection() {
  const corporateProblems = [
    "Don't know which professor or lab can solve their problem",
    "Don't trust academic timelines — projects slip, priorities shift",
    "Can't structure research contracts with university legal teams",
    "Don't want to manage PhDs, publications, and lab dynamics",
  ];
  const labProblems = [
    "Don't know what industry problems actually need solving",
    "Can't convert cutting-edge research into product deliverables",
    "Overwhelmed by IP ownership, licensing, and patent complexity",
    "No bandwidth for legal overhead, contracting, and admin",
  ];

  return (
    <section id="problem" className="py-32 relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge
            variant="outline"
            className="border-destructive/40 text-destructive bg-destructive/10 text-xs tracking-widest uppercase mb-4 px-4 py-1.5"
          >
            The Problem
          </Badge>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Why Industry–Academia
            <br />
            <span className="gradient-text">Collaboration Fails</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Two worlds with massive potential value — separated by a chasm of
            friction neither side knows how to cross.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-border bg-card p-8 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-destructive/5 rounded-full blur-3xl" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">
                  For
                </p>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Corporations
                </h3>
              </div>
            </div>
            <ul className="space-y-4">
              {corporateProblems.map((p, i) => (
                <li
                  key={p}
                  className="flex gap-3 font-body text-sm text-muted-foreground"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-destructive/20 flex-shrink-0 flex items-center justify-center">
                    <span className="text-destructive text-xs font-bold">
                      {i + 1}
                    </span>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-border bg-card p-8 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                <Microscope className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">
                  For
                </p>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Research Labs
                </h3>
              </div>
            </div>
            <ul className="space-y-4">
              {labProblems.map((p, i) => (
                <li
                  key={p}
                  className="flex gap-3 font-body text-sm text-muted-foreground"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">
                      {i + 1}
                    </span>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center glow-teal"
        >
          <p className="font-display font-semibold text-lg text-foreground">
            ResearchBridge sits exactly here —
            <span className="text-primary">
              {" "}
              the Research Product Manager + Marketplace
            </span>{" "}
            that removes every layer of friction.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    icon: Search,
    title: "Research Talent Scouting",
    desc: "We identify the best labs globally for your specific problem — electrochemistry, protein folding, semiconductor design — and deliver a shortlist with expected cost and timelines.",
    tag: "Discovery",
  },
  {
    icon: BarChart3,
    title: "Research Project Management",
    desc: "Academics are not product managers. We become the execution layer — managing milestones, deliverables, timelines, and communication so your research actually ships.",
    tag: "Execution",
  },
  {
    icon: Database,
    title: "Research Intelligence Platform",
    desc: "\u201cBloomberg for research labs.\u201d A live database of labs, professors, patents, publications, grants, and TRL levels worldwide — queryable by problem, domain, and output.",
    tag: "Intelligence",
  },
  {
    icon: Scale,
    title: "IP & Licensing Structuring",
    desc: "Standardized deal templates for patent ownership, licensing, and revenue sharing. We handle the university legal overhead so you can focus on the research.",
    tag: "Legal",
  },
  {
    icon: Network,
    title: "Corporate Research Programs",
    desc: "Long-term, multi-lab research pipelines. We act as your embedded Chief Research Officer — connecting you to 3–5 global labs running a coordinated 5-year program.",
    tag: "Programs",
  },
  {
    icon: Rocket,
    title: "Research-to-Startup Spinouts",
    desc: "University research \u2192 prototype \u2192 startup formation \u2192 VC funding \u2192 equity. We identify breakthrough research and structure the spinout — the Y Combinator for deep tech.",
    tag: "Spinouts",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge
            variant="outline"
            className="border-primary/40 text-primary bg-primary/10 text-xs tracking-widest uppercase mb-4 px-4 py-1.5"
          >
            What We Do
          </Badge>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Six Ways We Bridge
            <br />
            <span className="gradient-text">the Research Gap</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            From initial scouting to startup spinout — we own the entire
            research-to-product lifecycle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-border bg-card p-7 overflow-hidden cursor-default transition-colors hover:border-primary/40"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                    <s.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-body font-medium text-primary/70 border border-primary/20 bg-primary/5 rounded-full px-3 py-1">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const INDUSTRIES = [
  { icon: Cpu, label: "Semiconductors" },
  { icon: Brain, label: "AI & Machine Learning" },
  { icon: Battery, label: "Battery Tech" },
  { icon: Wind, label: "Climate Tech" },
  { icon: Shield, label: "Defense" },
  { icon: Atom, label: "Pharma & BioTech" },
];

function IndustriesSection() {
  return (
    <section className="py-20 border-y border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-body uppercase tracking-widest text-muted-foreground">
            Industries Spending Billions on R&amp;D
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.04 }}
              className="flex items-center gap-2.5 border border-border bg-background hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 rounded-full px-5 py-2.5 cursor-default"
            >
              <ind.icon className="w-4 h-4 text-primary" />
              <span className="font-body text-sm text-foreground font-medium">
                {ind.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function NetworkEffectsSection() {
  const nodes = [
    { label: "More Labs", angle: 0 },
    { label: "More Companies", angle: 60 },
    { label: "More Projects", angle: 120 },
    { label: "More Data", angle: 180 },
    { label: "Better Matching", angle: 240 },
    { label: "Network Growth", angle: 300 },
  ];

  return (
    <section id="why-us" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge
            variant="outline"
            className="border-primary/40 text-primary bg-primary/10 text-xs tracking-widest uppercase mb-4 px-4 py-1.5"
          >
            Venture Scale
          </Badge>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Why VCs
            <span className="gradient-text"> Love This</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Network effects compound. The dataset becomes the moat. No dominant
            global platform exists — yet.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center glow-teal">
                  <Atom className="w-8 h-8 text-primary animate-pulse-glow" />
                </div>
              </div>
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 320 320"
                aria-hidden="true"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="130"
                  fill="none"
                  stroke="oklch(0.72 0.18 192 / 0.15)"
                  strokeWidth="1"
                  strokeDasharray="8 4"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="90"
                  fill="none"
                  stroke="oklch(0.72 0.18 192 / 0.1)"
                  strokeWidth="1"
                />
              </svg>
              {nodes.map((node, i) => {
                const rad = (node.angle * Math.PI) / 180;
                const r = 130;
                const cx = 50 + (r / 3.2) * Math.cos(rad);
                const cy = 50 + (r / 3.2) * Math.sin(rad);
                return (
                  <motion.div
                    key={node.label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.4 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center"
                    style={{ left: `${cx}%`, top: `${cy}%` }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-primary mx-auto mb-1 animate-pulse-glow" />
                    <span className="font-body text-xs text-primary whitespace-nowrap font-medium">
                      {node.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <div className="space-y-5">
            {[
              {
                title: "The Dataset Becomes the Moat",
                desc: "Every project adds proprietary data about labs, timelines, success rates, and IP outcomes. Competitors can't replicate years of structured research intelligence.",
              },
              {
                title: "No Dominant Global Platform Exists",
                desc: "Innoget, NineSigma, Yet2 — all partial solutions. No one owns the full stack: discovery + project management + IP structuring + spinouts.",
              },
              {
                title: "Network Effects Compound",
                desc: "More labs attract more companies. More projects generate more data. Better matching attracts better labs. The flywheel accelerates.",
              },
              {
                title: "Deep Tech R&D is a $Trillion Market",
                desc: "Pharma, semiconductors, defense, AI — industries spending billions on R&D. Even a 1% share of that market is massive.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
                  <ChevronRight className="w-3 h-3 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WaitlistSection({
  preselectedType,
}: { preselectedType: OrgType | null }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [orgType, setOrgType] = useState<OrgType>(
    preselectedType ?? OrgType.company,
  );
  const [emailBlurred, setEmailBlurred] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { data: alreadyOnList } = useIsOnWaitlist(email, emailBlurred);
  const { mutateAsync: addToWaitlist, isPending, isError } = useAddToWaitlist();

  useEffect(() => {
    if (preselectedType !== null) setOrgType(preselectedType);
  }, [preselectedType]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (alreadyOnList) return;
    try {
      await addToWaitlist({ name, email, organization: org, orgType });
      setSubmitted(true);
      toast.success("You're on the list! We'll be in touch soon.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="waitlist" className="py-32 relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-1/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <Badge
            variant="outline"
            className="border-primary/40 text-primary bg-primary/10 text-xs tracking-widest uppercase mb-4 px-4 py-1.5"
          >
            Early Access
          </Badge>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Be Among the First
            <br />
            <span className="gradient-text">to Bridge the Gap</span>
          </h2>
          <p className="text-muted-foreground font-body">
            Join the waitlist. Companies get early access to our research
            scouting network. Labs get featured in our intelligence platform.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl border border-border bg-card p-8 glow-teal"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                data-ocid="waitlist.success_state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-5 glow-teal">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-2">
                  You&apos;re on the list!
                </h3>
                <p className="font-body text-muted-foreground">
                  We&apos;ll reach out soon with early access details.
                  You&apos;re helping bridge the gap between research and
                  industry.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label className="font-body text-sm text-muted-foreground">
                    I am joining as
                  </Label>
                  <div data-ocid="waitlist.toggle" className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setOrgType(OrgType.company)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-body font-medium transition-all duration-200 ${
                        orgType === OrgType.company
                          ? "border-primary/60 bg-primary/15 text-primary glow-teal-sm"
                          : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      }`}
                    >
                      <Building2 className="w-4 h-4" /> A Company
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrgType(OrgType.lab)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-body font-medium transition-all duration-200 ${
                        orgType === OrgType.lab
                          ? "border-primary/60 bg-primary/15 text-primary glow-teal-sm"
                          : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      }`}
                    >
                      <Microscope className="w-4 h-4" /> A Research Lab
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="font-body text-sm text-muted-foreground"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    data-ocid="waitlist.input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Sarah Chen"
                    required
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary/60 font-body"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="font-body text-sm text-muted-foreground"
                  >
                    Work Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    data-ocid="waitlist.email_input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailBlurred(false);
                    }}
                    onBlur={() => setEmailBlurred(true)}
                    placeholder="sarah@deeptech.com"
                    required
                    className={`bg-input border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary/60 font-body ${
                      alreadyOnList ? "border-primary/60" : ""
                    }`}
                  />
                  <AnimatePresence>
                    {alreadyOnList && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1.5 text-xs text-primary font-body"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        You&apos;re already on the list!
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="org"
                    className="font-body text-sm text-muted-foreground"
                  >
                    {orgType === OrgType.company
                      ? "Company Name"
                      : "University / Lab Name"}
                  </Label>
                  <Input
                    id="org"
                    data-ocid="waitlist.org_input"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={
                      orgType === OrgType.company ? "BASF SE" : "MIT CSAIL"
                    }
                    required
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary/60 font-body"
                  />
                </div>

                <AnimatePresence>
                  {isError && (
                    <motion.div
                      data-ocid="waitlist.error_state"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-destructive font-body bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      Something went wrong. Please try again.
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button
                  data-ocid="waitlist.submit_button"
                  type="submit"
                  disabled={isPending || !!alreadyOnList}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold py-5 text-base glow-teal transition-all duration-200 hover:scale-[1.01] disabled:opacity-50 disabled:scale-100"
                >
                  {isPending ? (
                    <span
                      data-ocid="waitlist.loading_state"
                      className="flex items-center justify-center gap-2"
                    >
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Joining…
                    </span>
                  ) : alreadyOnList ? (
                    "Already Registered"
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Join the Waitlist <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground font-body">
                  No spam. No commitment. Early access to the platform.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-card/30 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
            <Atom className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="font-display font-bold text-base text-foreground">
            Research<span className="text-primary">Bridge</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground font-body text-center">
          &copy; {year}. Built with &#10084;&#65039; using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
        <div className="flex items-center gap-5 text-xs text-muted-foreground font-body">
          <button
            type="button"
            onClick={() => scrollTo("problem")}
            className="hover:text-foreground transition-colors"
          >
            Problem
          </button>
          <button
            type="button"
            onClick={() => scrollTo("services")}
            className="hover:text-foreground transition-colors"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => scrollTo("waitlist")}
            className="hover:text-foreground transition-colors"
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [preselectedType, setPreselectedType] = useState<OrgType | null>(null);
  function handleCTAClick(type: OrgType) {
    setPreselectedType(type);
    setTimeout(() => scrollTo("waitlist"), 50);
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      <Navbar onJoinClick={() => scrollTo("waitlist")} />
      <main>
        <Hero onCTAClick={handleCTAClick} />
        <ProblemSection />
        <ServicesSection />
        <IndustriesSection />
        <NetworkEffectsSection />
        <WaitlistSection preselectedType={preselectedType} />
      </main>
      <Footer />
    </div>
  );
}
