import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Mail } from "lucide-react";

const ACCESS_EMAIL = "walvekarabhishek701@gmail.com";
const ACCESS_MAILTO = `mailto:${ACCESS_EMAIL}?subject=${encodeURIComponent(
  "Access request: Customer Support AI Agent"
)}&body=${encodeURIComponent(
  "Hi Abhishek,\n\nI'd like access to the Customer Support AI Agent demo.\n\nThanks."
)}`;

const featured = {
  title: "Customer Support AI Agent",
  tech: ["FastAPI", "LangGraph", "Next.js", "WebRTC", "pgvector"],
  desc: "Support agent with streaming chat and live WebRTC voice on one session, so a caller can switch mid-conversation. Five chained tools with human approval before any money moves, Anthropic-to-OpenAI failover, and a tier-aware RAG pipeline that refuses rather than guesses. In-browser observability for first-token latency, cached-token cost, and barge-in.",
  live: "https://realtime-support-agent.vercel.app",
  github: null,
};

const projects = [
  {
    num: "01",
    title: "Zelyx",
    tech: ["Next.js 15", "FastAPI", "Postgres", "Docker"],
    desc: "AI proxy that routes LLM calls through a self-hosted gateway for real-time spend tracking and audit trails with no app code changes. Gate engine enforces per-key budget caps, model allowlists, and payment-risk signals. Next.js 15 dashboard covers cost, latency, token, and error breakdowns by team and model.",
    tag: "AI Proxy",
    accentBg: "#111111",
    accentText: "#F9F7F2",
    github: null,
    live: "https://nexus-alpha-five-55.vercel.app",
  },
  {
    num: "02",
    title: "FinSight",
    tech: ["Python", "BM25", "XBRL", "ChromaDB", "Docker"],
    desc: "Grounded financial research agent over live SEC filings. Query router checks an XBRL fact store first, then falls back to hybrid BM25 + dense retrieval, so LLM calls go only to ambiguous queries. Three-layer refusal system and eval suite: retrieval hit@k, gold-number and citation accuracy, and an LLM judge.",
    tag: "AI / Finance",
    accentBg: "#0047FF",
    accentText: "#EEF0FF",
    github: "https://github.com/Abhishek-701/FinSight",
    live: "https://finsight-vh4y.onrender.com/",
  },
];

const Projects = () => (
  <section id="projects" className="border-t border-[#E8E4D8] py-28 px-6">
    <div className="mx-auto max-w-6xl">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#888880]"
      >
        04 — Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mb-14 font-heading font-extrabold leading-tight text-[#111111]"
        style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
      >
        Things I've{" "}
        <span style={{ color: "#0047FF" }}>built</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mb-6 overflow-hidden rounded-2xl border border-[#E8E4D8] bg-white"
      >
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-between p-8">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#00C853] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                  Live
                </span>
                <span className="rounded-full border border-[#E8E4D8] bg-[#F9F7F2] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#888880]">
                  Password protected
                </span>
              </div>

              <h3 className="mb-3 font-heading text-3xl font-extrabold text-[#111111]">
                {featured.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-[#555550]">
                {featured.desc}
              </p>

              <div className="mb-8 flex flex-wrap gap-1.5">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#E8E4D8] bg-[#F9F7F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#666660]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={featured.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0047FF] px-4 py-2 font-mono text-xs font-bold text-white transition-opacity hover:opacity-85"
              >
                Visit live demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={ACCESS_MAILTO}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4D8] px-4 py-2 font-mono text-xs font-bold text-[#444440] transition-colors hover:border-[#0047FF]/30"
              >
                <Mail className="h-3.5 w-3.5" /> Email for access
              </a>
            </div>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden border-t border-[#E8E4D8] bg-[#111111] p-8 md:border-l md:border-t-0">
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#555550]">
              Demo access
            </p>
            <h4 className="mb-3 font-heading text-xl font-extrabold text-white">
              Password protected
            </h4>
            <p className="mb-6 text-sm leading-relaxed text-[#888880]">
              The live demo is up at realtime-support-agent.vercel.app. Email me
              and I’ll send you the password.
            </p>
            <a
              href={ACCESS_MAILTO}
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-xs font-bold text-[#111111] transition-opacity hover:opacity-85"
            >
              <Mail className="h-3.5 w-3.5" /> {ACCESS_EMAIL}
            </a>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E4D8] bg-white transition-all duration-300 hover:border-[#0047FF]/30 hover:shadow-[0_12px_48px_rgba(0,71,255,0.1)] hover:-translate-y-1"
          >
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ backgroundColor: p.accentBg }}
            >
              <span
                className="font-mono text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: p.accentText, opacity: 0.6 }}
              >
                {p.tag}
              </span>
              <div className="flex gap-2.5" style={{ color: p.accentText, opacity: 0.5 }}>
                {p.github ? (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <Github className="h-4 w-4 opacity-30" />
                )}
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <ExternalLink className="h-4 w-4 opacity-30" />
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-[#00C853] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-85"
                >
                  Live <ArrowUpRight className="h-3 w-3" />
                </a>
              )}

              <div className="mb-1 flex items-start justify-between gap-2">
                <h3 className="font-heading text-lg font-bold leading-snug text-[#111111]">
                  {p.title}
                </h3>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#CCCCCC] transition-colors group-hover:text-[#0047FF]"
                />
              </div>

              <p className="mb-5 flex-1 text-sm leading-relaxed text-[#888880]">
                {p.desc}
              </p>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#E8E4D8] bg-[#F9F7F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#666660]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0047FF] px-4 py-2 font-mono text-xs font-bold text-white transition-opacity hover:opacity-85"
                >
                  Visit site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
