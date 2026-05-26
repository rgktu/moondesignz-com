"use client";
import { useState, useEffect, useCallback } from "react";

type Phase = "idle" | "analyzing" | "result";

const STEPS = [
  "Website wird analysiert …",
  "Designstruktur wird erkannt …",
  "Conversion-Potenzial wird berechnet …",
  "Premium-Mockup wird erstellt …",
];
const STEP_MS = [900, 850, 950, 850];

const ACCENTS = [
  "#6366f1","#8b5cf6","#0ea5e9","#10b981",
  "#f59e0b","#ec4899","#f97316",
];

function hashStr(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i);
  return Math.abs(h);
}

function extractDomain(url: string) {
  let u = url.trim();
  if (!u.startsWith("http")) u = "https://" + u;
  try { return new URL(u).hostname.replace(/^www\./, ""); }
  catch { return u.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0]; }
}

function extractBrand(url: string) {
  const d = extractDomain(url);
  const n = d.split(".")[0];
  return n.charAt(0).toUpperCase() + n.slice(1);
}

function getAccent(brand: string) {
  return ACCENTS[hashStr(brand) % ACCENTS.length];
}

function isValidUrl(url: string) {
  const clean = url.trim().replace(/^https?:\/\//, "").replace(/^www\./, "");
  return /^[\w-]+(\.[\w-]+)+/.test(clean);
}

/* ──────────────────────────────────────────
   Scale wrapper: renders full-size content
   scaled into a smaller clipping container
─────────────────────────────────────────── */
function Scaled({ w, h, scale, children }: { w: number; h: number; scale: number; children: React.ReactNode }) {
  return (
    <div style={{ width: w * scale, height: h * scale, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
        {children}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   Full-size (1440×900) premium site mockup
─────────────────────────────────────────── */
function SiteMockup({ brand, accent }: { brand: string; accent: string }) {
  return (
    <div style={{ width: 1440, height: 900, background: "#07070f", fontFamily: "'Inter',-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)", width: 1100, height: 700, background: `radial-gradient(ellipse, ${accent}22 0%, transparent 65%)`, pointerEvents: "none" }} />

      {/* Nav */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 80px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: `linear-gradient(135deg, ${accent}, ${accent}99)`, boxShadow: `0 4px 16px ${accent}44` }} />
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 19, letterSpacing: -0.5 }}>{brand}</span>
        </div>
        <div style={{ display: "flex", gap: 38 }}>
          {["Leistungen", "Über uns", "Portfolio", "Blog"].map(l => (
            <span key={l} style={{ color: "rgba(255,255,255,0.38)", fontSize: 14, fontWeight: 500 }}>{l}</span>
          ))}
        </div>
        <div style={{ background: accent, borderRadius: 100, padding: "11px 26px", color: "#fff", fontSize: 14, fontWeight: 700, boxShadow: `0 4px 18px ${accent}44` }}>
          Kontakt →
        </div>
      </div>

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 5, display: "flex", gap: 64, alignItems: "center", padding: "58px 80px 44px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 24, background: `${accent}12`, border: `1px solid ${accent}2e`, borderRadius: 100, padding: "7px 16px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 7px ${accent}` }} />
            <span style={{ color: accent, fontSize: 12, fontWeight: 600 }}>Premium Webdesign · 2026</span>
          </div>
          <div style={{ color: "#fff", fontSize: 58, fontWeight: 900, letterSpacing: -3, lineHeight: 1.04, marginBottom: 20 }}>
            {brand}.<br />
            <span style={{ background: `linear-gradient(135deg, ${accent} 0%, #a78bfa 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Neu gedacht.</span><br />
            <span style={{ color: "rgba(255,255,255,0.78)" }}>Neu gebaut.</span>
          </div>
          <div style={{ color: "rgba(255,255,255,0.44)", fontSize: 17, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>
            Eine Website, die Vertrauen schafft, Kunden gewinnt und täglich für dein Business arbeitet.
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 40 }}>
            <div style={{ background: accent, borderRadius: 100, padding: "13px 30px", color: "#fff", fontSize: 15, fontWeight: 700, boxShadow: `0 8px 24px ${accent}44` }}>
              Projekt starten →
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "13px 30px", color: "rgba(255,255,255,0.55)", fontSize: 15 }}>
              Portfolio ansehen
            </div>
          </div>
          <div style={{ display: "flex", gap: 36 }}>
            {[{ v: "+340%", l: "Mehr Anfragen" }, { v: "2–4 Wo.", l: "Bis zum Launch" }, { v: "100/100", l: "PageSpeed Score" }].map(m => (
              <div key={m.l}>
                <div style={{ color: "#fff", fontSize: 22, fontWeight: 900, letterSpacing: -1 }}>{m.v}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 3 }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        <div style={{ width: 440, flexShrink: 0 }}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 22, padding: 26 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              {[{ l: "Seitenbesucher", v: "9.8K", c: "#22c55e" }, { l: "Konversionen", v: "8.4%", c: accent }].map(s => (
                <div key={s.l} style={{ flex: 1, background: "rgba(0,0,0,0.35)", borderRadius: 14, padding: "15px 17px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ color: "rgba(255,255,255,0.32)", fontSize: 11, marginBottom: 5 }}>{s.l}</div>
                  <div style={{ color: s.c, fontSize: 27, fontWeight: 900, letterSpacing: -1.5 }}>{s.v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 14, padding: "16px", display: "flex", alignItems: "flex-end", gap: 5, height: 108, border: "1px solid rgba(255,255,255,0.04)" }}>
              {[28, 44, 35, 62, 50, 78, 68, 88, 75, 95, 82, 100].map((h, i) => (
                <div key={i} style={{ flex: 1, borderRadius: "2px 2px 0 0", background: i >= 10 ? `linear-gradient(180deg, ${accent}, ${accent}77)` : `${accent}28`, height: `${h}%` }} />
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
              {["✓ SEO", "✓ Responsive", "✓ PageSpeed 100", "✓ Live in 2–4 Wo."].map(t => (
                <span key={t} style={{ background: `${accent}12`, border: `1px solid ${accent}28`, color: accent, borderRadius: 100, padding: "4px 11px", fontSize: 11, fontWeight: 600 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature strip */}
      <div style={{ position: "relative", zIndex: 5, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, padding: "20px 80px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {[
          { icon: "🎯", t: "Conversion-First Design", d: "Strategische UX, die Besucher in Kunden verwandelt." },
          { icon: "⚡", t: "Technische Exzellenz", d: "Next.js, 100 PageSpeed, Core Web Vitals – alles grün." },
          { icon: "🔍", t: "Lokales SEO", d: "Sichtbar genau dann, wenn deine Kunden suchen." },
        ].map(f => (
          <div key={f.t} style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "22px 22px" }}>
            <span style={{ fontSize: 26 }}>{f.icon}</span>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, margin: "10px 0 6px" }}>{f.t}</div>
            <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 13, lineHeight: 1.6 }}>{f.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   Mobile mockup (390×844)
─────────────────────────────────────────── */
function SiteMockupMobile({ brand, accent }: { brand: string; accent: string }) {
  return (
    <div style={{ width: 390, height: 844, background: "#07070f", fontFamily: "'Inter',-apple-system,sans-serif", overflow: "hidden", position: "relative", userSelect: "none" }}>
      <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 380, height: 380, background: `radial-gradient(ellipse, ${accent}25 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "68px 24px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: `linear-gradient(135deg, ${accent}, ${accent}99)` }} />
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>{brand}</span>
        </div>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>☰</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 5, padding: "36px 24px 24px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 18, background: `${accent}12`, border: `1px solid ${accent}30`, borderRadius: 100, padding: "6px 13px" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: accent }} />
          <span style={{ color: accent, fontSize: 11, fontWeight: 600 }}>Premium · 2026</span>
        </div>
        <div style={{ color: "#fff", fontSize: 34, fontWeight: 900, letterSpacing: -2, lineHeight: 1.06, marginBottom: 14 }}>
          {brand}.<br />
          <span style={{ background: `linear-gradient(135deg, ${accent}, #a78bfa)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Neu gedacht.</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.42)", fontSize: 14, lineHeight: 1.65, marginBottom: 24 }}>
          Eine Website, die Vertrauen schafft und Kunden gewinnt.
        </div>
        <div style={{ background: accent, borderRadius: 100, padding: "13px 24px", color: "#fff", fontSize: 15, fontWeight: 700, textAlign: "center", boxShadow: `0 6px 20px ${accent}40`, marginBottom: 20 }}>
          Projekt starten →
        </div>
        <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
          {[{ v: "+340%", l: "Anfragen" }, { v: "2–4W.", l: "Lieferzeit" }, { v: "100", l: "PageSpeed" }].map((m, i) => (
            <div key={m.l} style={{ flex: 1, padding: "12px 8px", textAlign: "center", borderRight: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
              <div style={{ color: "#fff", fontSize: 15, fontWeight: 900, letterSpacing: -0.5 }}>{m.v}</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, marginTop: 2 }}>{m.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { icon: "🎯", t: "Conversion-Design" },
          { icon: "⚡", t: "100 PageSpeed Score" },
          { icon: "🔍", t: "Lokales SEO" },
        ].map(f => (
          <div key={f.t} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "13px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 18 }}>{f.icon}</span>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{f.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Device frames ── */
function LaptopFrame({ contentW, contentH, children }: { contentW: number; contentH: number; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
      <div style={{ background: "linear-gradient(160deg,#2e2e2e,#1a1a1a)", borderRadius: "16px 16px 0 0", padding: "13px 13px 0", boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 40px 80px rgba(0,0,0,0.7),inset 0 0 0 1px rgba(0,0,0,0.5)" }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2a2a2a", border: "1px solid #333", margin: "0 auto 10px", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8)" }} />
        <div style={{ width: contentW, height: contentH, overflow: "hidden", borderRadius: "4px 4px 0 0", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.4)" }}>
          {children}
        </div>
      </div>
      <div style={{ width: contentW + 26, height: 18, background: "linear-gradient(180deg,#252525,#1e1e1e)", borderBottom: "1px solid rgba(255,255,255,0.04)" }} />
      <div style={{ width: (contentW + 26) * 1.1, height: 12, background: "linear-gradient(180deg,#1e1e1e,#161616)", borderRadius: "0 0 10px 10px", boxShadow: "0 8px 28px rgba(0,0,0,0.5)", position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "44%", height: 5, background: "#141414", borderRadius: "0 0 5px 5px" }} />
      </div>
    </div>
  );
}

function TabletFrame({ contentW, contentH, children }: { contentW: number; contentH: number; children: React.ReactNode }) {
  const b = 18;
  return (
    <div style={{ background: "linear-gradient(145deg,#2e2e2e,#1e1e1e)", borderRadius: 22, padding: b, boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 20px 60px rgba(0,0,0,0.6),inset 0 0 0 1px rgba(0,0,0,0.4)", position: "relative", flexShrink: 0, display: "inline-block" }}>
      <div style={{ position: "absolute", top: b - 1, left: "50%", transform: "translateX(-50%)", width: 5, height: 5, borderRadius: "50%", background: "#333" }} />
      <div style={{ width: contentW, height: contentH, overflow: "hidden", borderRadius: 8, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)" }}>
        {children}
      </div>
      <div style={{ width: 60, height: 4, background: "#333", borderRadius: 2, margin: "10px auto 0" }} />
    </div>
  );
}

function PhoneFrame({ contentW, contentH, children }: { contentW: number; contentH: number; children: React.ReactNode }) {
  const b = 12;
  return (
    <div style={{ background: "linear-gradient(145deg,#2e2e2e,#1c1c1c)", borderRadius: 46, padding: b, boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07),0 20px 60px rgba(0,0,0,0.6),inset 0 0 0 1px rgba(0,0,0,0.4)", position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", width: 80, height: 22, background: "#000", borderRadius: 11, zIndex: 20 }} />
      <div style={{ position: "absolute", right: -2.5, top: "30%", width: 2.5, height: 50, background: "#2a2a2a", borderRadius: "0 2px 2px 0" }} />
      <div style={{ position: "absolute", left: -2.5, top: "25%", width: 2.5, height: 28, background: "#2a2a2a", borderRadius: "2px 0 0 2px" }} />
      <div style={{ position: "absolute", left: -2.5, top: "36%", width: 2.5, height: 28, background: "#2a2a2a", borderRadius: "2px 0 0 2px" }} />
      <div style={{ width: contentW, height: contentH, overflow: "hidden", borderRadius: 36, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.35)" }}>
        {children}
      </div>
      <div style={{ width: 80, height: 4, background: "rgba(255,255,255,0.18)", borderRadius: 2, margin: "8px auto 0" }} />
    </div>
  );
}

/* ──────────────────────────────────────────
   Main exported component
─────────────────────────────────────────── */
export default function WebsiteTransformation() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [inputUrl, setInputUrl] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [revealPhone, setRevealPhone] = useState(false);
  const [revealDesktop, setRevealDesktop] = useState(false);
  const [revealTablet, setRevealTablet] = useState(false);
  const [revealCTA, setRevealCTA] = useState(false);

  // Responsive desktop scale
  const [deskScale, setDeskScale] = useState(0.36);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w <= 520) setDeskScale(Math.min(0.36, (w - 48 - 26) / 1440));
      else if (w <= 900) setDeskScale(Math.min(0.36, (w - 48 - 26) / 1440));
      else setDeskScale(0.36);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const brand = url ? extractBrand(url) : "Dein Business";
  const accent = url ? getAccent(extractBrand(url)) : "#6366f1";

  const deskW = Math.round(1440 * deskScale);
  const deskH = Math.round(900 * deskScale);
  const tabScale = 0.194;
  const tabW = Math.round(1440 * tabScale);
  const tabH = Math.round(900 * tabScale);
  const phoneScale = 0.362;
  const phoneW = Math.round(390 * phoneScale);
  const phoneH = Math.round(844 * phoneScale);

  const startAnalysis = useCallback(() => {
    if (!isValidUrl(inputUrl)) {
      setUrlError("Bitte gib eine gültige Website-URL ein – z.B. beispiel.de");
      return;
    }
    setUrlError("");
    setUrl(inputUrl);
    setPhase("analyzing");
    setCurrentStep(0);
    setCompletedSteps([]);

    let elapsed = 0;
    STEPS.forEach((_, i) => {
      setTimeout(() => setCurrentStep(i), elapsed);
      elapsed += STEP_MS[i];
      const e = elapsed;
      setTimeout(() => setCompletedSteps(prev => [...prev, i]), e);
    });
    setTimeout(() => setPhase("result"), elapsed + 400);
  }, [inputUrl]);

  useEffect(() => {
    if (phase === "result") {
      const t1 = setTimeout(() => setRevealPhone(true), 80);
      const t2 = setTimeout(() => setRevealDesktop(true), 320);
      const t3 = setTimeout(() => setRevealTablet(true), 580);
      const t4 = setTimeout(() => setRevealCTA(true), 900);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
    } else {
      setRevealPhone(false);
      setRevealDesktop(false);
      setRevealTablet(false);
      setRevealCTA(false);
    }
  }, [phase]);

  const reset = () => {
    setPhase("idle");
    setInputUrl("");
    setUrl("");
    setUrlError("");
    setCurrentStep(-1);
    setCompletedSteps([]);
  };

  return (
    <section style={{ background: "#0a0a0f", padding: "100px 24px 110px", position: "relative", overflow: "hidden" }}>
      {/* ambient glow */}
      <div style={{ position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)", width: 900, height: 700, background: "radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -100, right: "10%", width: 500, height: 500, background: `radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: phase === "idle" ? 56 : 48 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 22, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.22)", borderRadius: 100, padding: "7px 18px" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#6366f1", boxShadow: "0 0 8px #6366f1" }} />
            <span style={{ color: "#a5b4fc", fontSize: 13, fontWeight: 600, letterSpacing: 0.2 }}>Website Transformation</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,4.5vw,54px)", fontWeight: 900, letterSpacing: -2, lineHeight: 1.05, margin: "0 0 18px" }}>
            Wie sieht deine Website<br />
            <span style={{ background: "linear-gradient(135deg, #6366f1, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              in Zukunft aus?
            </span>
          </h2>
          {phase === "idle" && (
            <p style={{ color: "rgba(255,255,255,0.42)", fontSize: 17, maxWidth: 480, margin: "0 auto", lineHeight: 1.65 }}>
              Gib deine aktuelle Website-URL ein und sieh, wie dein Auftritt mit moondesignz aussehen könnte.
            </p>
          )}
        </div>

        {/* ── IDLE: URL input ── */}
        {phase === "idle" && (
          <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{
              background: "rgba(255,255,255,0.045)",
              border: urlError ? "1.5px solid rgba(239,68,68,0.45)" : "1.5px solid rgba(255,255,255,0.1)",
              borderRadius: 18, padding: "6px 6px 6px 22px",
              display: "flex", alignItems: "center", gap: 12,
              backdropFilter: "blur(12px)",
              transition: "border-color 0.2s",
              boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
            }}
              onFocusCapture={e => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlurCapture={e => (e.currentTarget.style.borderColor = urlError ? "rgba(239,68,68,0.45)" : "rgba(255,255,255,0.1)")}
            >
              <span style={{ color: "rgba(255,255,255,0.22)", fontSize: 16, flexShrink: 0 }}>🌐</span>
              <input
                type="url"
                placeholder="z.B. deinebusiness.de oder https://example.com"
                value={inputUrl}
                onChange={e => { setInputUrl(e.target.value); setUrlError(""); }}
                onKeyDown={e => e.key === "Enter" && startAnalysis()}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 16, fontFamily: "inherit", padding: "10px 0", caretColor: "#6366f1" }}
                autoComplete="url"
              />
              <button
                onClick={startAnalysis}
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none", borderRadius: 12, padding: "13px 26px", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", flexShrink: 0, whiteSpace: "nowrap", boxShadow: "0 4px 18px rgba(99,102,241,0.44)", transition: "transform 0.15s, opacity 0.15s", fontFamily: "inherit" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.opacity = "0.9"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.opacity = "1"; }}
              >
                Analysieren →
              </button>
            </div>
            {urlError && <p style={{ color: "#fc8181", fontSize: 13, margin: 0, paddingLeft: 4 }}>{urlError}</p>}
            <p style={{ color: "rgba(255,255,255,0.18)", fontSize: 12, textAlign: "center", margin: 0 }}>
              100 % kostenlos · Keine Anmeldung · Reine Designvorschau – kein echtes Redesign
            </p>
          </div>
        )}

        {/* ── ANALYZING: progress steps ── */}
        {phase === "analyzing" && (
          <div style={{ maxWidth: 540, margin: "0 auto", display: "flex", flexDirection: "column", gap: 30, alignItems: "center" }}>
            <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "10px 20px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "rgba(255,255,255,0.28)", fontSize: 13 }}>🌐</span>
              <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, fontWeight: 500 }}>{extractDomain(url)}</span>
            </div>

            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
              {STEPS.map((step, i) => {
                const done = completedSteps.includes(i);
                const active = currentStep === i && !done;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: i > currentStep ? 0.2 : 1, transition: "opacity 0.5s ease" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? "rgba(34,197,94,0.14)" : active ? "rgba(99,102,241,0.14)" : "rgba(255,255,255,0.04)",
                      border: done ? "1.5px solid rgba(34,197,94,0.38)" : active ? "1.5px solid rgba(99,102,241,0.48)" : "1.5px solid rgba(255,255,255,0.07)",
                      transition: "all 0.4s ease",
                    }}>
                      {done ? (
                        <span style={{ color: "#22c55e", fontSize: 14, fontWeight: 700 }}>✓</span>
                      ) : active ? (
                        <div style={{ width: 16, height: 16, borderRadius: "50%", border: "2.5px solid transparent", borderTopColor: "#6366f1", animationName: "spin", animationDuration: "0.75s", animationTimingFunction: "linear", animationIterationCount: "infinite" }} />
                      ) : (
                        <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 13, fontWeight: 600 }}>{i + 1}</span>
                      )}
                    </div>
                    <span style={{ color: done ? "#fff" : active ? "#a5b4fc" : "rgba(255,255,255,0.22)", fontSize: 15, fontWeight: done || active ? 600 : 400, transition: "color 0.4s ease" }}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── RESULT: three device mockups ── */}
        {phase === "result" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>

            {/* Before / after pill row */}
            <div style={{
              display: "flex", alignItems: "center", gap: 14, marginBottom: 44, flexWrap: "wrap", justifyContent: "center",
              opacity: revealDesktop ? 1 : 0,
              transform: revealDesktop ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}>
              <div style={{ background: "rgba(239,68,68,0.09)", border: "1px solid rgba(239,68,68,0.22)", borderRadius: 100, padding: "6px 16px" }}>
                <span style={{ color: "#fc8181", fontSize: 12, fontWeight: 600 }}>Vorher: {extractDomain(url)}</span>
              </div>
              <span style={{ color: "rgba(255,255,255,0.18)", fontSize: 18 }}>→</span>
              <div style={{ background: "rgba(34,197,94,0.09)", border: "1px solid rgba(34,197,94,0.22)", borderRadius: 100, padding: "6px 16px" }}>
                <span style={{ color: "#4ade80", fontSize: 12, fontWeight: 600 }}>Nachher: moondesignz Redesign</span>
              </div>
              <button onClick={reset} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "6px 14px", color: "rgba(255,255,255,0.38)", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.38)"}>
                Neue URL →
              </button>
            </div>

            {/* Three devices */}
            <div className="wt-devices" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 28 }}>

              {/* Phone – left */}
              <div className="wt-phone" style={{
                opacity: revealPhone ? 1 : 0,
                transform: revealPhone ? "translateY(0) rotate(-2.5deg)" : "translateY(70px) rotate(-2.5deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <PhoneFrame contentW={phoneW} contentH={phoneH}>
                  <Scaled w={390} h={844} scale={phoneScale}>
                    <SiteMockupMobile brand={brand} accent={accent} />
                  </Scaled>
                </PhoneFrame>
                <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>Smartphone</p>
              </div>

              {/* Desktop – center */}
              <div style={{
                opacity: revealDesktop ? 1 : 0,
                transform: revealDesktop ? "translateY(0)" : "translateY(90px)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <LaptopFrame contentW={deskW} contentH={deskH}>
                  <Scaled w={1440} h={900} scale={deskScale}>
                    <SiteMockup brand={brand} accent={accent} />
                  </Scaled>
                </LaptopFrame>
                <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>Desktop</p>
              </div>

              {/* Tablet – right */}
              <div className="wt-tablet" style={{
                opacity: revealTablet ? 1 : 0,
                transform: revealTablet ? "translateY(0) rotate(2deg)" : "translateY(70px) rotate(2deg)",
                transition: "opacity 0.9s cubic-bezier(0.34,1.56,0.64,1), transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
                transformOrigin: "bottom center",
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <TabletFrame contentW={tabW} contentH={tabH}>
                  <Scaled w={1440} h={900} scale={tabScale}>
                    <SiteMockup brand={brand} accent={accent} />
                  </Scaled>
                </TabletFrame>
                <p style={{ color: "rgba(255,255,255,0.22)", fontSize: 10, fontWeight: 700, textAlign: "center", marginTop: 12, letterSpacing: 1.2, textTransform: "uppercase" }}>Tablet</p>
              </div>

            </div>

            {/* CTA block */}
            <div style={{
              marginTop: 68, textAlign: "center", maxWidth: 600,
              opacity: revealCTA ? 1 : 0,
              transform: revealCTA ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, margin: "0 0 10px" }}>Das könnte dein neuer Online-Auftritt sein.</p>
              <h3 style={{ color: "#fff", fontSize: "clamp(20px,3vw,34px)", fontWeight: 800, letterSpacing: -1, margin: "0 0 30px", lineHeight: 1.2 }}>
                Willst du so eine Website<br />für dein Business?
              </h3>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="#termin"
                  onClick={e => { e.preventDefault(); document.getElementById("termin")?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 100, padding: "15px 34px", color: "#fff", fontSize: 15, fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 8px 30px rgba(99,102,241,0.44)", transition: "transform 0.15s, opacity 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                  💬 Meine Website transformieren lassen
                </a>
                <a
                  href="#termin"
                  onClick={e => { e.preventDefault(); document.getElementById("termin")?.scrollIntoView({ behavior: "smooth" }); }}
                  style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 100, padding: "15px 30px", color: "rgba(255,255,255,0.55)", fontSize: 15, textDecoration: "none", display: "inline-flex", alignItems: "center", transition: "border-color 0.15s, color 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
                >
                  Kostenlose Website-Analyse →
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
