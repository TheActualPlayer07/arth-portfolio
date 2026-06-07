"use client";
import { useState, useRef, useEffect } from "react";
import profile from "@/data/profile.json";

// ── Types ─────────────────────────────────────────────────────────────────────
type Msg = { role: "user" | "assistant"; content: string };

// ── Helpers ───────────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: string }) {
  return (
    <p className="section-label mb-6">
      <span style={{ color: "var(--accent)" }}>▸</span> {children}
    </p>
  );
}

function Tag({ children }: { children: string }) {
  return <span className="tag">{children}</span>;
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const links = ["about", "skills", "projects", "experience", "education", "contact"];
  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(10,10,10,0.9)", borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14, color: "var(--accent)" }}>
          {profile.name.split(" ")[0]}
          <span style={{ color: "var(--text)" }}>.</span>
        </span>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="nav-link">{l}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onAsk }: { onAsk: () => void }) {
  const [displayed, setDisplayed] = useState("");
  const full = profile.tagline;

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setDisplayed(full.slice(0, i + 1));
      i++;
      if (i >= full.length) clearInterval(t);
    }, 60);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "120px 24px 80px",
        maxWidth: 1100, margin: "0 auto",
      }}
    >
      <div style={{ animationDelay: "0.1s" }} className="animate-fade-up">
        <p className="section-label mb-4">Available for opportunities · {profile.location}</p>
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(42px, 7vw, 88px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.0,
            marginBottom: 24,
            color: "var(--text)",
          }}
        >
          {profile.name.split(" ").map((word, i) => (
            <span key={i} style={i % 2 === 1 ? { color: "var(--accent)" } : {}}>
              {word}{" "}
            </span>
          ))}
        </h1>
        <p
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(16px, 2.5vw, 24px)",
            color: "var(--muted)",
            marginBottom: 12,
            fontWeight: 400,
          }}
        >
          {profile.title}
        </p>
        <p
          style={{
            fontSize: "clamp(18px, 2vw, 22px)",
            color: "var(--text)",
            marginBottom: 40,
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {displayed}<span className="cursor" />
        </p>
        <p
          style={{
            maxWidth: 520,
            color: "var(--muted)",
            fontSize: 14,
            lineHeight: 1.8,
            marginBottom: 48,
          }}
        >
          {profile.about}
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button
            onClick={onAsk}
            style={{
              background: "var(--accent)", color: "#000",
              border: "none", padding: "12px 28px",
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: 13, letterSpacing: "0.05em",
              cursor: "pointer", borderRadius: 2,
              transition: "opacity 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
          >
            ASK ME ANYTHING ↗
          </button>
          <a
            href={profile.resume}
            target="_blank"
            style={{
              border: "1px solid var(--border)", color: "var(--text)",
              padding: "12px 28px", fontFamily: "'Syne', sans-serif",
              fontWeight: 600, fontSize: 13, letterSpacing: "0.05em",
              textDecoration: "none", borderRadius: 2,
              transition: "border-color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseOut={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            RESUME
          </a>
        </div>
      </div>

      {/* scroll hint */}
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
        <p className="muted" style={{ fontSize: 11, letterSpacing: "0.2em", marginBottom: 8 }}>SCROLL</p>
        <div style={{ width: 1, height: 40, background: "linear-gradient(var(--accent), transparent)", margin: "0 auto" }} />
      </div>
    </section>
  );
}

// ── Skills ────────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>02 — Skills</SectionLabel>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: 48 }}>
        What I <span className="accent-text">work with</span>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 1 }}>
        {Object.entries(profile.skills).map(([category, items]) => (
          <div
            key={category}
            className="card"
            style={{ padding: "24px", borderRadius: 2 }}
          >
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, color: "var(--accent)", letterSpacing: "0.1em", marginBottom: 16, textTransform: "uppercase" }}>
              {category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {items.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>03 — Projects</SectionLabel>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: 48 }}>
        Things I've <span className="accent-text">built</span>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 1 }}>
        {profile.projects.map((p, i) => (
          <div key={i} className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                {p.github && (
                  <a href={p.github} target="_blank" style={{ color: "var(--muted)", fontSize: 12, textDecoration: "none" }} className="nav-link">
                    GH↗
                  </a>
                )}
                {p.link && (
                  <a href={p.link} target="_blank" style={{ color: "var(--accent)", fontSize: 12, textDecoration: "none" }} className="nav-link">
                    LIVE↗
                  </a>
                )}
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>
                {p.name}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>{p.description}</p>
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
              {p.highlights.map((h, j) => (
                <li key={j} style={{ fontSize: 12, color: "var(--muted)" }}>
                  <span style={{ color: "var(--accent)" }}>→</span> {h}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
              {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Experience ────────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>04 — Experience</SectionLabel>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: 48 }}>
        Where I've <span className="accent-text">worked</span>
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {profile.experience.map((exp, i) => (
          <div key={i} className="card" style={{ padding: "32px 28px", display: "grid", gridTemplateColumns: "1fr auto", gap: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18 }}>{exp.role}</h3>
                <span style={{ color: "var(--accent)", fontSize: 12 }}>@ {exp.company}</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 16 }}>{exp.description}</p>
              <ul style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {exp.highlights.map((h, j) => (
                  <li key={j} style={{ fontSize: 12, color: "var(--muted)" }}>
                    <span style={{ color: "var(--accent)" }}>▸</span> {h}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)" }}>{exp.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Education ─────────────────────────────────────────────────────────────────
function Education() {
  return (
    <section id="education" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>05 — Education</SectionLabel>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: 48 }}>
        Where I <span className="accent-text">studied</span>
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {profile.education.map((edu, i) => (
          <div key={i} className="card" style={{ padding: "32px 28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              <div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{edu.degree}</h3>
                <p style={{ color: "var(--accent)", fontSize: 13 }}>{edu.institution}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)" }}>{edu.duration}</p>
                <p style={{ fontSize: 13, color: "var(--text)", marginTop: 4 }}>{edu.grade}</p>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {edu.highlights.map((h) => <Tag key={h}>{h}</Tag>)}
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ marginTop: 48 }}>
        <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
          Achievements
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {profile.achievements.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ color: "var(--accent)", fontSize: 12, marginTop: 2 }}>★</span>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ padding: "100px 24px 160px", maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
      <SectionLabel>06 — Contact</SectionLabel>
      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          marginBottom: 16,
        }}
      >
        Let's <span className="accent-text">work together</span>
      </h2>
      <p style={{ color: "var(--muted)", marginBottom: 48, fontSize: 14 }}>
        Open to roles, collaborations, and interesting conversations.
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
        <a
          href={`mailto:${profile.email}`}
          style={{
            background: "var(--accent)", color: "#000",
            padding: "14px 32px", textDecoration: "none",
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: 13, letterSpacing: "0.05em", borderRadius: 2,
          }}
        >
          EMAIL ↗
        </a>
        <a href={profile.github} target="_blank" style={{ border: "1px solid var(--border)", color: "var(--text)", padding: "14px 32px", textDecoration: "none", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, borderRadius: 2, letterSpacing: "0.05em" }}>
          GITHUB
        </a>
        <a href={profile.linkedin} target="_blank" style={{ border: "1px solid var(--border)", color: "var(--text)", padding: "14px 32px", textDecoration: "none", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, borderRadius: 2, letterSpacing: "0.05em" }}>
          LINKEDIN
        </a>
      </div>
    </section>
  );
}

// ── AI Chat Widget ─────────────────────────────────────────────────────────────
function ChatWidget({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: `Hey! I'm an AI trained on ${profile.name}'s profile. Ask me anything about their work, skills, or experience.` },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = [
    "What stack do you use?",
    "Tell me about your ML work",
    "What roles are you open to?",
    "Best project?",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  async function send(text?: string) {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    setInput("");
    const newMsgs: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(newMsgs);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          history: newMsgs.slice(1, -1).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMessages([...newMsgs, { role: "assistant", content: data.answer || data.error || "Something went wrong." }]);
    } catch {
      setMessages([...newMsgs, { role: "assistant", content: "Connection error. Try again." }]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed", bottom: 24, right: 24, zIndex: 1000,
        width: "min(420px, calc(100vw - 48px))",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 2,
        boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
        display: "flex", flexDirection: "column",
        maxHeight: "70vh",
        animation: "fadeUp 0.2s ease",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid var(--border)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}
      >
        <div>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14 }}>
            Ask <span style={{ color: "var(--accent)" }}>{profile.name.split(" ")[0]}</span> AI
          </p>
          <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Grounded in real profile data</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "pulse-dot 2s infinite" }} />
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 18, lineHeight: 1 }}
          >×</button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div
              className={m.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}
              style={{ maxWidth: "80%", padding: "10px 14px", lineHeight: 1.6 }}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div className="chat-bubble-ai" style={{ padding: "10px 14px" }}>
              <span style={{ color: "var(--muted)" }}>thinking<span className="cursor" /></span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div style={{ padding: "0 20px 12px", display: "flex", flexWrap: "wrap", gap: 6 }}>
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              style={{
                background: "transparent", border: "1px solid var(--border)",
                color: "var(--muted)", fontSize: 11, padding: "4px 10px",
                cursor: "pointer", borderRadius: 1, fontFamily: "'DM Mono', monospace",
                transition: "all 0.15s",
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") send(); }}
          placeholder="Ask anything..."
          style={{
            flex: 1, background: "var(--surface2)",
            border: "1px solid var(--border)",
            color: "var(--text)", padding: "10px 14px",
            fontFamily: "'DM Mono', monospace", fontSize: 13,
            outline: "none", borderRadius: 2,
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
        <button
          onClick={() => send()}
          disabled={loading || !input.trim()}
          style={{
            background: "var(--accent)", color: "#000",
            border: "none", padding: "10px 16px",
            cursor: "pointer", fontFamily: "'Syne', sans-serif",
            fontWeight: 700, fontSize: 13, borderRadius: 2,
            opacity: loading || !input.trim() ? 0.4 : 1,
            transition: "opacity 0.2s",
          }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}

// ── FAB (floating button) ─────────────────────────────────────────────────────
function FAB({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 999,
        background: "var(--accent)", color: "#000",
        border: "none", borderRadius: 2,
        padding: "14px 20px",
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: 13, letterSpacing: "0.05em",
        cursor: "pointer",
        boxShadow: "0 8px 32px rgba(232,255,71,0.3)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,255,71,0.4)"; }}
      onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(232,255,71,0.3)"; }}
    >
      ASK AI ✦
    </button>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "24px", textAlign: "center" }}>
      <p style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em" }}>
        © {new Date().getFullYear()} {profile.name} · Built with Next.js + Claude AI
      </p>
    </footer>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <>
      <Nav />
      <main>
        <Hero onAsk={() => setChatOpen(true)} />
        <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
        <Skills />
        <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
        <Projects />
        <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
        <Experience />
        <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
        <Education />
        <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
        <Contact />
      </main>
      <Footer />
      {chatOpen ? (
        <ChatWidget open={chatOpen} onClose={() => setChatOpen(false)} />
      ) : (
        <FAB onClick={() => setChatOpen(true)} />
      )}
    </>
  );
}
