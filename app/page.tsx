"use client";

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import SiteFooter from "./components/SiteFooter";
import CookieNotice from "./CookieNotice";
import WebsiteTransformation from "./components/WebsiteTransformation";

/* ─────────────────────────────────────────────
   Falling keyword data  (icon + label + color)
───────────────────────────────────────────── */
/* xDur/yDur = independent X and Y float period (different → Lissajous path) */
const WORDS = [
  /* left */
  { icon: "🔍", w: "SEO",        color: "#00dc3c", x: 5,  delay: 0,  dur: 80, sz: 11, xDur: 55, yDur: 80, radar: true },
  { icon: "🎯", w: "Conversion", color: "#6366f1", x: 16, delay: 27, dur: 76, sz: 10, xDur: 80, yDur: 58 },
  { icon: "🎨", w: "Branding",   color: "#f43f5e", x: 26, delay: 54, dur: 83, sz: 10, xDur: 88, yDur: 63 },
  { icon: "⚡", w: "Speed",      color: "#0ea5e9", x: 35, delay: 18, dur: 79, sz: 10, xDur: 74, yDur: 66 },
  /* right */
  { icon: "👥", w: "Leads",       color: "#ec4899", x: 70, delay: 14, dur: 78, sz: 11, xDur: 58, yDur: 78 },
  { icon: "🚀", w: "Traffic",     color: "#8b5cf6", x: 81, delay: 41, dur: 81, sz: 10, xDur: 62, yDur: 86 },
  { icon: "🏆", w: "Performance", color: "#10b981", x: 90, delay: 67, dur: 77, sz: 10, xDur: 78, yDur: 56 },
  { icon: "📈", w: "Umsatz",      color: "#f59e0b", x: 62, delay: 52, dur: 82, sz: 10, xDur: 68, yDur: 76 },
];

const DAYS_HEADER = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONTH_NAMES = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const TIME_SLOTS = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];
const BOOKING_TIME_ZONE = "Europe/Berlin";

type CalendarMonth = { year: number; monthIndex: number };

function getBerlinDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BOOKING_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return { year, monthIndex: month - 1, day };
}

function getMonthFromDateKey(dateKey: string): CalendarMonth {
  const { year, monthIndex } = parseDateKey(dateKey);
  return { year, monthIndex };
}

function addMonths(month: CalendarMonth, amount: number): CalendarMonth {
  const date = new Date(Date.UTC(month.year, month.monthIndex + amount, 1));
  return { year: date.getUTCFullYear(), monthIndex: date.getUTCMonth() };
}

function getMonthKey(month: CalendarMonth) {
  return `${month.year}-${String(month.monthIndex + 1).padStart(2, "0")}`;
}

function buildCalendarDays(month: CalendarMonth) {
  const firstDay = new Date(Date.UTC(month.year, month.monthIndex, 1)).getUTCDay();
  const leadingEmptyDays = (firstDay + 6) % 7;
  const daysInMonth = new Date(Date.UTC(month.year, month.monthIndex + 1, 0)).getUTCDate();
  return [
    ...Array.from({ length: leadingEmptyDays }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      return {
        day,
        dateKey: `${month.year}-${String(month.monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      };
    }),
  ];
}

function formatBookingDate(dateKey: string) {
  const { year, monthIndex, day } = parseDateKey(dateKey);
  return `${day}. ${MONTH_NAMES[monthIndex]} ${year}`;
}

export default function Home() {
  const [todayDate, setTodayDate] = useState(getBerlinDateKey);
  const [calendarMonth, setCalendarMonth] = useState<CalendarMonth>(() => getMonthFromDateKey(getBerlinDateKey()));
  const [selectedDate, setSelectedDate] = useState(getBerlinDateKey);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bookingState, setBookingState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [zoomLink, setZoomLink] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactState, setContactState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [contactError, setContactError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentMonth = getMonthFromDateKey(todayDate);
  const calendarMonthForView = getMonthKey(calendarMonth) < getMonthKey(currentMonth) ? currentMonth : calendarMonth;
  const calendarDays = useMemo(() => buildCalendarDays(calendarMonthForView), [calendarMonthForView.year, calendarMonthForView.monthIndex]);
  const selectedDateForBooking = selectedDate < todayDate ? todayDate : selectedDate;
  const currentMonthKey = getMonthKey(currentMonth);
  const visibleMonthKey = getMonthKey(calendarMonthForView);
  const canGoToPreviousMonth = visibleMonthKey > currentMonthKey;

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-anim]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("anim-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("anim-in");
          io.unobserve(el);
        }
      });
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const updateToday = () => setTodayDate(getBerlinDateKey());
    const timer = window.setInterval(updateToday, 60_000);
    window.addEventListener("focus", updateToday);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", updateToday);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

  const bookAppointment = async () => {
    if (!selectedDateForBooking || selectedDateForBooking < todayDate || !selectedTime || !name || !email || !isValidEmail(email)) return;
    setBookingState("loading");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, date: selectedDateForBooking, time: selectedTime }),
      });
      const data = await res.json();
      if (data.success) {
        setZoomLink(data.joinUrl);
        setBookingState("success");
      } else {
        setBookingError(data.error ?? "Unbekannter Fehler");
        setBookingState("error");
      }
    } catch (e) {
      setBookingError(e instanceof Error ? e.message : "Netzwerkfehler");
      setBookingState("error");
    }
  };

  const sendContact = async () => {
    if (!contactName || !contactEmail || !isValidEmail(contactEmail) || !contactMessage) return;
    setContactState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: contactName, email: contactEmail, message: contactMessage }),
      });
      const data = await res.json();
      if (data.success) {
        setContactState("sent");
      } else {
        setContactError(data.error ?? "Unbekannter Fehler");
        setContactState("error");
      }
    } catch (e) {
      setContactError(e instanceof Error ? e.message : "Netzwerkfehler");
      setContactState("error");
    }
  };

  /* ── shared button styles ── */
  const btnPrimary: React.CSSProperties = {
    background: "#111", color: "#fff", border: "none",
    borderRadius: 100, padding: "13px 26px",
    fontSize: 14, fontWeight: 600, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 7,
    boxShadow: "0 4px 18px rgba(0,0,0,0.18)",
    transition: "opacity .15s",
  };

  return (
    <div style={{
      background: "#f4f4f4",
      backgroundImage: [
        "linear-gradient(to bottom, #f4f4f4 0px, transparent 110px)",
        "linear-gradient(rgba(0,0,0,0.036) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(0,0,0,0.036) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 50px 50px, 50px 50px",
      backgroundRepeat: "no-repeat, repeat, repeat",
      minHeight: "100vh",
      fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif",
      color: "#111",
      position: "relative",
    }}>

      {/* ═══════════════════════════════════════
          FALLING WORDS BACKGROUND
      ═══════════════════════════════════════ */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        {WORDS.map((item, i) => (
          /* ── outer span: falls down with gentle sway ── */
          <span key={i} style={{
            position: "absolute",
            left: `${item.x}%`,
            top: 0,
            whiteSpace: "nowrap",
            display: "inline-block",
            opacity: 0.65,
            willChange: "transform, opacity",
            animationName: "fall",
            animationDuration: `${item.dur}s`,
            animationDelay: `${item.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationFillMode: "both",
            userSelect: "none",
          }}>
            {/* ── word row: radar (SEO only) + label ── */}
            <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 7 }}>

              {/* SEO gets the animated radar widget */}
              {"radar" in item && item.radar && <RadarWidget size={item.sz} />}

              {/* Word label */}
              <span style={{ fontSize: item.sz, fontWeight: 800, color: item.color, letterSpacing: -0.4 }}>
                {item.w}
              </span>

              {/* ── emoji: Lissajous float independent of the word ── */}
              <span style={{
                position: "absolute",
                top: "50%", left: "50%",
                width: 0, height: 0, display: "block",
                willChange: "transform",
                animationName: "emojiFloatX",
                animationDuration: `${item.xDur}s`,
                animationTimingFunction: "ease-in-out",
                animationIterationCount: "infinite",
                animationDelay: `${item.delay * 0.3}s`,
              }}>
                <span style={{
                  display: "block",
                  willChange: "transform",
                  animationName: "emojiFloatY",
                  animationDuration: `${item.yDur}s`,
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationDelay: `${item.delay * 0.2}s`,
                }}>
                  <span style={{
                    position: "absolute",
                    fontSize: item.sz + 4,
                    top:  -((item.sz + 4) / 2),
                    left: -((item.sz + 4) / 2),
                    lineHeight: 1,
                  }}>{item.icon}</span>
                </span>
              </span>

            </span>
          </span>
        ))}
      </div>

      {/* Everything above the falling layer */}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ═══════════════════════════════════════
            NAV
        ═══════════════════════════════════════ */}
        <nav style={{
          position: "sticky", top: 0, zIndex: 50,
          background: "rgba(244,244,244,0.88)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          padding: "0 24px",
        }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 18, letterSpacing: -0.5, cursor: "pointer" }}
              onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setMobileMenuOpen(false); }}>
              <Image src="/Moondesignz.png" alt="moondesignz Logo - Webdesign Frankfurt und günstige Webseiten kaufen" title="moondesignz - Webseiten kaufen in Frankfurt" width={44} height={44} priority sizes="44px" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "contain", display: "block" }} />
              moondesignz
            </div>

            {/* Desktop links */}
            <div className="mob-hide" style={{ display: "flex", gap: 32, alignItems: "center" }}>
              {[
                { label: "Leistungen", id: "leistungen", href: undefined },
                { label: "Referenzen", id: "portfolio", href: undefined },
                { label: "Über mich", id: undefined, href: "/ueber-mich" },
                { label: "Kontakt", id: "kontakt", href: undefined },
                { label: "Erstgespräch", id: "termin", href: undefined },
              ].map((item) => (
                <a key={item.label}
                  href={item.href ?? `#${item.id}`}
                  onClick={item.id ? (e) => { e.preventDefault(); scrollTo(item.id!); } : undefined}
                  style={{ fontSize: 14, color: "#555", textDecoration: "none", fontWeight: 500 }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#111")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#555")}>
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right side: Desktop CTA + Mobile hamburger */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button className="mob-hide" style={btnPrimary} onClick={() => scrollTo("termin")}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.82")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                <span>💬</span> Projekt anfragen
              </button>
              {/* Hamburger button – mobile only */}
              <button className="mob-hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{ background: mobileMenuOpen ? "#111" : "#fff", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 10, width: 42, height: 42, alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all .2s" }}>
                <span style={{ fontSize: 18, color: mobileMenuOpen ? "#fff" : "#111", lineHeight: 1 }}>
                  {mobileMenuOpen ? "✕" : "☰"}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {mobileMenuOpen && (
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", padding: "12px 16px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
              {[
                { label: "Leistungen", id: "leistungen", href: undefined },
                { label: "Referenzen", id: "portfolio", href: undefined },
                { label: "Über mich", id: undefined, href: "/ueber-mich" },
                { label: "Kontakt", id: "kontakt", href: undefined },
                { label: "FAQ", id: "faq", href: undefined },
              ].map((item) => (
                <a key={item.label}
                  href={item.href ?? `#${item.id}`}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (item.id) { e.preventDefault(); scrollTo(item.id!); }
                  }}
                  style={{ display: "block", padding: "13px 14px", fontSize: 16, fontWeight: 600, color: "#111", textDecoration: "none", borderRadius: 10, background: "transparent", transition: "background .15s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.04)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  {item.label}
                </a>
              ))}
              <div style={{ height: 1, background: "rgba(0,0,0,0.07)", margin: "8px 0" }} />
              <button style={{ ...btnPrimary, justifyContent: "center", fontSize: 15, padding: "14px" }}
                onClick={() => { setMobileMenuOpen(false); scrollTo("termin"); }}>
                💬 Kostenloses Erstgespräch buchen
              </button>
            </div>
          )}
        </nav>

        {/* ═══════════════════════════════════════
            HERO
        ═══════════════════════════════════════ */}
        <section style={{ textAlign: "center", padding: "100px 24px 90px", maxWidth: 800, margin: "0 auto" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#fff", borderRadius: 100, padding: "7px 18px",
            fontSize: 13, fontWeight: 500, color: "#333",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 36,
          }}>
            <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
            Verfügbar für Projekte
          </div>

          <h1 data-anim="up" style={{ fontSize: "clamp(38px,6vw,72px)", fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.5, margin: "0 0 24px", color: "#0a0a0a" }}>
            <span style={{ whiteSpace: "nowrap" }}>Webdesign{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "75%", top: 0,
                  fontSize: "1em",
                  fontWeight: 900,
                  color: "rgba(29, 78, 216, 0.1)",
                  WebkitTextStroke: "1.5px rgba(29, 78, 216, 0.42)",
                  letterSpacing: -3,
                  whiteSpace: "nowrap",
                  pointerEvents: "none",
                  userSelect: "none",
                  lineHeight: 1,
                  zIndex: 0,
                  animationName: "frankfurtFloat",
                  animationDuration: "7s",
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                }}
              >069</span>
              <span style={{ position: "relative", zIndex: 1 }}>Frankfurt</span>
            </span>
            {" –"}</span><br />KI-gestützte Websites,<br />die Umsatz bringen
          </h1>

          <p data-anim="up" style={{ fontSize: 17, color: "#666", lineHeight: 1.65, maxWidth: 540, margin: "0 auto 44px", transitionDelay: "0.15s" }}>
            Ich bin Göktu Sen, Webentwickler aus Frankfurt am Main. Ich baue Websites mit Next.js, die gefunden werden und konvertieren – für lokale Unternehmen, die online mehr erreichen wollen.
          </p>

          <div data-anim="up" style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap", transitionDelay: "0.3s" }}>
            <button style={btnPrimary} onClick={() => scrollTo("termin")}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.82")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              💬 Projekt anfragen
            </button>
            <p style={{ fontSize: 12, color: "#aaa", margin: 0 }}>100 % kostenlos und unverbindlich</p>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            WEBSITE TRANSFORMATION
        ═══════════════════════════════════════ */}
        <WebsiteTransformation />

        {/* ═══════════════════════════════════════
            PROBLEMS
        ═══════════════════════════════════════ */}
        <section id="leistungen" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 44 }}>
            <Pill>Aktuelle Probleme</Pill>
            <h2 style={h2}>Warum deine Website deinen Umsatz bremst</h2>
          </div>

          {/* ── Light container ── */}
          <div style={{
            background: "#fff",
            borderRadius: 28,
            border: "1px solid rgba(0,0,0,0.06)",
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.07)",
          }}>

            {/* 4 equal-height cards */}
            <div className="resp-grid-4" style={{ padding: 22, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, alignItems: "stretch" }}>

              {[
                {
                  label: "Trust Score",
                  labelColor: "#e8a0a0",
                  border: "rgba(239,68,68,0.13)",
                  visual: (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: "100%" }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, lineHeight: 1 }}>
                        <span style={{ fontSize: 72, fontWeight: 900, color: "#ef4444", letterSpacing: -3 }}>34</span>
                        <span style={{ fontSize: 20, color: "#f0bbbb", fontWeight: 600, marginBottom: 12 }}>/100</span>
                      </div>
                      <div style={{ width: "100%", height: 4, background: "rgba(239,68,68,0.15)", borderRadius: 2 }}>
                        <div style={{ width: "34%", height: "100%", background: "#ef4444", borderRadius: 2 }} />
                      </div>
                    </div>
                  ),
                  title: "Vertrauens-Verlust",
                  desc: "Dein Produkt ist Premium, der Auftritt nicht. Kunden urteilen in den ersten Sekunden.",
                },
                {
                  label: "Diese Woche",
                  labelColor: "#d4a847",
                  border: "rgba(245,158,11,0.13)",
                  visual: (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
                      <div style={{ background: "rgba(239,68,68,0.09)", borderRadius: 11, padding: "11px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 12, color: "#c09050", fontWeight: 600 }}>Kosten</span>
                        <span style={{ fontSize: 22, fontWeight: 900, color: "#ef4444", letterSpacing: -0.5 }}>+281%</span>
                      </div>
                      <div style={{ background: "rgba(0,0,0,0.05)", borderRadius: 11, padding: "11px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 12, color: "#c09050", fontWeight: 600 }}>Leads</span>
                        <span style={{ fontSize: 22, fontWeight: 900, color: "#bbb", letterSpacing: -0.5 }}>−23%</span>
                      </div>
                    </div>
                  ),
                  title: "Verbranntes Budget",
                  desc: "Deine Website verbrennt Werbebudget, ohne qualifizierte Leads zu generieren.",
                },
                {
                  label: "Marktvergleich",
                  labelColor: "#a98be0",
                  border: "rgba(139,92,246,0.13)",
                  visual: (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: "100%" }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, lineHeight: 1 }}>
                        <span style={{ fontSize: 72, fontWeight: 900, color: "#8b5cf6", letterSpacing: -3 }}>1</span>
                        <span style={{ fontSize: 18, color: "#c4aef5", fontWeight: 600, marginBottom: 12 }}>von 100</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: 4, width: "100%" }}>
                        {Array.from({ length: 30 }, (_, i) => (
                          <div key={i} style={{ aspectRatio: "1", borderRadius: "50%", background: i === 0 ? "#8b5cf6" : "rgba(139,92,246,0.15)" }} />
                        ))}
                      </div>
                    </div>
                  ),
                  title: "Austauschbare Identität",
                  desc: "Du siehst aus wie 100 Andere und fällst bei Kunden nicht auf.",
                },
                {
                  label: "Google Position",
                  labelColor: "#7bc3e0",
                  border: "rgba(14,165,233,0.13)",
                  visual: (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: "100%" }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, lineHeight: 1 }}>
                        <span style={{ fontSize: 36, fontWeight: 900, color: "#9dcfe8", letterSpacing: -1, marginBottom: 4 }}>#</span>
                        <span style={{ fontSize: 72, fontWeight: 900, color: "#0ea5e9", letterSpacing: -3 }}>47</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 40, width: "100%" }}>
                        {[18, 32, 24, 14, 38, 20, 10].map((h, i) => (
                          <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 4 ? "#0ea5e9" : "rgba(14,165,233,0.18)", borderRadius: "3px 3px 0 0" }} />
                        ))}
                      </div>
                    </div>
                  ),
                  title: "Keine Sichtbarkeit",
                  desc: "Ohne SEO-Fundament wirst du nicht gefunden — deine Konkurrenz schon.",
                },
              ].map((card, i) => (
                <div key={i} data-anim="up" style={{ borderRadius: 18, overflow: "hidden", border: `1px solid ${card.border}`, display: "flex", flexDirection: "column", transitionDelay: `${i * 0.12}s` }}>
                  <div style={{
                    background: "linear-gradient(150deg,#f9f9f9,#f2f2f2)",
                    padding: "28px 20px 22px",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
                    height: 210, justifyContent: "center",
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: card.labelColor, letterSpacing: 1.5, textTransform: "uppercase" }}>{card.label}</span>
                    {card.visual}
                  </div>
                  <div style={{ padding: "20px 22px 24px", background: "#fff", flex: 1 }}>
                    <h3 style={{ fontWeight: 800, fontSize: 15, margin: "0 0 7px", color: "#111", letterSpacing: -0.3 }}>{card.title}</h3>
                    <p style={{ color: "#888", fontSize: 13, lineHeight: 1.65, margin: 0 }}>{card.desc}</p>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════
            WAS DICH ERWARTET
        ═══════════════════════════════════════ */}
        <section style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>Das erwartet dich</Pill>
            <h2 style={h2}>Von Erstgespräch bis Launch –<br />ein klarer Prozess</h2>
          </div>

          <div className="resp-bento" style={{ display: "grid", gridTemplateColumns: "5fr 4fr 4fr", gridTemplateRows: "auto auto", gap: 16 }}>

            {/* Card 1: Prozess-Timeline (tall, spans 2 rows) */}
            <div data-anim="left" style={{ gridColumn: "1", gridRow: "1 / 3" }}>
              <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: cardShadow, height: "100%", display: "flex", flexDirection: "column" }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 24px" }}>Der Ablauf</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 0, flex: 1 }}>
                  {[
                    { step: "01", title: "Kostenloses Erstgespräch", desc: "20 Min. · Ziele & Vision besprechen", color: "#6366f1" },
                    { step: "02", title: "Strategie & Konzept",     desc: "Wireframes · Sitemap · Textstrategie", color: "#8b5cf6" },
                    { step: "03", title: "Design & Entwicklung",    desc: "Pixel-perfektes UI · Next.js · SEO", color: "#0ea5e9" },
                    { step: "04", title: "Review & Feedback",       desc: "2 Revisions-Runden inklusive", color: "#22c55e" },
                    { step: "05", title: "Launch & Übergabe",       desc: "Live · Einweisung · Support", color: "#f59e0b" },
                  ].map((s, i, arr) => (
                    <div key={s.step} style={{ display: "flex", gap: 18, position: "relative", paddingBottom: i < arr.length - 1 ? 28 : 0 }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
                        <div style={{ width: 44, height: 44, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 800, flexShrink: 0 }}>{s.step}</div>
                        {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: "#f0f0f0", marginTop: 5 }} />}
                      </div>
                      <div style={{ paddingTop: 8 }}>
                        <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: 15, color: "#111" }}>{s.title}</p>
                        <p style={{ margin: 0, fontSize: 13, color: "#aaa" }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2: Lieferzeit */}
            <div data-anim="up" style={{ gridColumn: "2", gridRow: "1", transitionDelay: "0.1s" }}>
              <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: cardShadow, height: "100%" }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 18px" }}>Lieferzeit</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { label: "Landing Page",    time: "1–2 Wo.",  pct: 30, color: "#22c55e" },
                    { label: "Business-Website",time: "2–3 Wo.",  pct: 55, color: "#6366f1" },
                    { label: "E-Commerce",      time: "3–5 Wo.",  pct: 80, color: "#f59e0b" },
                  ].map(r => (
                    <div key={r.label}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 11, color: "#777", fontWeight: 500 }}>{r.label}</span>
                        <span style={{ fontSize: 11, color: "#333", fontWeight: 700 }}>{r.time}</span>
                      </div>
                      <div style={{ height: 6, background: "#f0f0f0", borderRadius: 100 }}>
                        <div style={{ height: "100%", width: `${r.pct}%`, background: r.color, borderRadius: 100, animationName: "scaleBarIn", animationDuration: "1.2s", animationTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)", animationFillMode: "both" }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 20, background: "#f0fdf4", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, border: "1px solid #bbf7d0" }}>
                  <span style={{ fontSize: 16 }}>⚡</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#16a34a" }}>Schnellster Anbieter in Frankfurt</span>
                </div>
              </div>
            </div>

            {/* Card 3: Inklusive-Checkliste */}
            <div data-anim="right" style={{ gridColumn: "3", gridRow: "1", transitionDelay: "0.2s" }}>
              <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: cardShadow, height: "100%" }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>Immer inklusive</p>
                {[
                  "SEO-Grundoptimierung",
                  "Mobile Responsive",
                  "Core Web Vitals: 100",
                  "Kontaktformular",
                  "2 Revisions-Runden",
                  "30 Tage Support",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #f4f4f4" }}>
                    <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#f0fdf4", border: "1.5px solid #86efac", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 10, color: "#16a34a", fontWeight: 800 }}>✓</span>
                    <span style={{ fontSize: 13, color: "#444", fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 4: Vorteile KI vs Standard */}
            <div data-anim="flip" style={{ gridColumn: "2 / 4", gridRow: "2", transitionDelay: "0.15s" }}>
              <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: cardShadow }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 18px" }}>moondesignz vs. Standard-Agentur</p>
                <div className="resp-compare-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[
                    { label: "Direkter Kontakt",  a: true,  b: false },
                    { label: "KI-beschleunigt",   a: true,  b: false },
                    { label: "Feste Preise",      a: true,  b: false },
                    { label: "Lieferung in 2–4 Wo.", a: true, b: false },
                    { label: "SEO inklusive",     a: true,  b: false },
                    { label: "30 Tage Support",   a: true,  b: false },
                  ].map(row => (
                    <div key={row.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#f9f9f9", borderRadius: 10, padding: "10px 14px" }}>
                      <span style={{ fontSize: 12, color: "#555", fontWeight: 500 }}>{row.label}</span>
                      <div style={{ display: "flex", gap: 6 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: row.a ? "#16a34a" : "#ef4444", background: row.a ? "#f0fdf4" : "#fff1f1", borderRadius: 100, padding: "2px 8px" }}>{row.a ? "✓ Ich" : "✗"}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: row.b ? "#16a34a" : "#ccc", background: "#f9f9f9", borderRadius: 100, padding: "2px 8px" }}>{row.b ? "✓" : "✗ Agentur"}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════
            CTA STRIP
        ═══════════════════════════════════════ */}
        <section style={{ padding: "80px 24px 90px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="zoom" className="resp-cta-strip" style={{ background: "#111", borderRadius: 20, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr auto 390px", alignItems: "stretch", minHeight: 220 }}>
            <div className="resp-cta-text" style={{ padding: "44px 48px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
              <p style={{ color: "#555", fontSize: 13, margin: 0, fontWeight: 600 }}>30+ erfolgreiche Projekte · Frankfurt & digital</p>
              <h2 style={{ color: "#fff", fontSize: "clamp(20px,2.8vw,34px)", fontWeight: 800, letterSpacing: -1, margin: 0, lineHeight: 1.1 }}>
                Jetzt mit KI-gestützter<br />Webentwicklung durchstarten.
              </h2>
              <p style={{ color: "#666", fontSize: 14, margin: 0 }}>Webdesign Frankfurt – strategisch, modern, messbar.</p>
              <div style={{ marginTop: 8 }}>
                <button style={{ background: "#fff", color: "#111", border: "none", borderRadius: 100, padding: "14px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 4px 18px rgba(0,0,0,0.3)" }}
                  onClick={() => scrollTo("termin")}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                  💬 Projekt anfragen
                </button>
              </div>
            </div>
            <div className="resp-cta-divider" style={{ width: 1, background: "rgba(255,255,255,0.07)", margin: "32px 0" }} />
            <div className="resp-cta-image" style={{ position: "relative", overflow: "hidden" }}>
              <Image src="/Webseiten kaufen-Frankfurt am Main.jpg" alt="Webentwickler in Frankfurt am Main für moderne und günstige Webseiten" title="Webseiten kaufen Frankfurt am Main - moderne Webentwicklung"
                fill sizes="(max-width: 900px) 100vw, 390px" loading="lazy" style={{ objectFit: "cover", objectPosition: "50% 20%", display: "block", filter: "brightness(0.85)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(17,17,17,0.5) 0%, transparent 40%)" }} />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            STRENGTHS
        ═══════════════════════════════════════ */}
        <section id="strengths" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>Meine Stärken</Pill>
            <h2 style={h2}>KI-Technologie trifft Frankfurter Webentwicklung</h2>
          </div>

          <div className="resp-bento" style={{ display: "grid", gridTemplateColumns: "5fr 4fr 4fr", gridTemplateRows: "auto auto", gap: 16 }}>

            {/* ── Card 1: Pixel-genaues Design – browser mockup (spans 2 rows) ── */}
            <div data-anim="left" style={{ gridColumn: "1", gridRow: "1 / 3" }}>
            <div style={{
              background: "#f5f5f7", borderRadius: 20, padding: 28, boxShadow: cardShadow,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              animationName: "cardFloat", animationDuration: "12s",
              animationTimingFunction: "ease-in-out", animationIterationCount: "infinite",
              animationDelay: "0s", height: "100%",
            }}>
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 16px" }}>Vorschau</p>
                {/* Browser mockup */}
                <div style={{ background: "#ecedf0", borderRadius: 14, overflow: "hidden", marginBottom: 18 }}>
                  <div style={{ background: "#e2e3e6", padding: "8px 12px", display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ display: "flex", gap: 5 }}>
                      <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#ef4444", opacity: 0.7 }} />
                      <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#f59e0b", opacity: 0.7 }} />
                      <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#22c55e", opacity: 0.7 }} />
                    </div>
                    <div style={{ flex: 1, background: "#fff", borderRadius: 6, padding: "4px 10px", fontSize: 9, color: "#aaa", marginLeft: 6 }}>deinbusiness.com</div>
                  </div>
                  <div style={{ padding: "22px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ height: 18, background: "#ddd", borderRadius: 7, width: "65%" }} />
                    <div style={{ height: 12, background: "#eaeaea", borderRadius: 7, width: "88%" }} />
                    <div style={{ height: 12, background: "#eaeaea", borderRadius: 7, width: "52%" }} />
                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      <div style={{ height: 36, background: "#111", borderRadius: 8, width: "44%", flexShrink: 0 }} />
                      <div style={{ height: 36, background: "#e8e8e8", borderRadius: 8, flex: 1 }} />
                    </div>
                    <div style={{ marginTop: 12, height: 76, background: "linear-gradient(135deg,#f0f4ff,#e8edff)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }} />
                    </div>
                  </div>
                </div>
                {/* Badge */}
                <div style={{ background: "#ecedf0", border: "1px solid #e0e1e4", borderRadius: 14, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 17 }}>💬</span>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, color: "#111", fontSize: 15 }}>Blitzschnell live</p>
                    <p style={{ margin: 0, color: "#999", fontSize: 13 }}>Gebaut für Ergebnisse</p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 24 }}>
                <h3 style={cardH3}>Pixel-genaues Design</h3>
                <p style={cardP}>Jede Seite entsteht mit Absicht — vom ersten Entwurf bis zur fertigen Conversion-Architektur.</p>
              </div>
            </div>
            </div>{/* /card1 wrapper */}

            {/* ── Card 2: Ergebnis-Tracking – animated bars (top middle) ── */}
            <div data-anim="zoom" style={{ gridColumn: "2", gridRow: "1", transitionDelay: "0.1s" }}>
            <div style={{
              background: "#f5f5f7", borderRadius: 20, padding: 28, boxShadow: cardShadow,
              display: "flex", flexDirection: "column",
              animationName: "cardFloat", animationDuration: "16s",
              animationTimingFunction: "ease-in-out", animationIterationCount: "infinite",
              animationDelay: "2.5s",
            }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 18px" }}>Ergebnisse</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 13, flex: 1, marginBottom: 18 }}>
                {[
                  { label: "Anfragen",   value: "320",      pct: 64, color: "#22c55e"  },
                  { label: "Reichweite", value: "18.400",   pct: 74, color: "#6366f1"  },
                  { label: "Besucher",   value: "9.200",    pct: 55, color: "#0ea5e9"  },
                  { label: "Abschlüsse", value: "5,3 %",    pct: 53, color: "#f59e0b"  },
                  { label: "Umsatz",     value: "€ 61.000", pct: 84, color: "#ec4899"  },
                ].map((bar, i) => (
                  <div key={bar.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 11, color: "#777", fontWeight: 500 }}>{bar.label}</span>
                      <span style={{ fontSize: 11, color: "#333", fontWeight: 700 }}>{bar.value}</span>
                    </div>
                    <div style={{ height: 7, background: "#e8e8ea", borderRadius: 100, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", width: `${bar.pct}%`,
                        background: bar.color, borderRadius: 100,
                        transformOrigin: "left center",
                        animationName: "scaleBarIn", animationDuration: "1.4s",
                        animationDelay: `${0.2 + i * 0.14}s`,
                        animationTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
                        animationFillMode: "both",
                      }} />
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={cardH3}>Daten statt Bauchgefühl</h3>
                <p style={cardP}>Ich messe alles, was zählt — und optimiere kontinuierlich auf Basis echter Nutzerdaten.</p>
              </div>
            </div>
            </div>{/* /card2 wrapper */}

            {/* ── Card 3: Digitale Sichtbarkeit – radar (top right) ── */}
            <div data-anim="right" style={{ gridColumn: "3", gridRow: "1", transitionDelay: "0.2s" }}>
            <div style={{
              background: "#f5f5f7", borderRadius: 20, padding: 28, boxShadow: cardShadow,
              display: "flex", flexDirection: "column", height: "100%",
              animationName: "cardFloat", animationDuration: "14s",
              animationTimingFunction: "ease-in-out", animationIterationCount: "infinite",
              animationDelay: "1.2s",
            }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 14px" }}>Markt-Analyse</p>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, flex: 1, marginBottom: 16 }}>
                <RadarWidget size={45} />
                <div style={{ textAlign: "center" }}>
                  <p style={{ margin: "0 0 4px", fontSize: 10, color: "#bbb", fontWeight: 600 }}>Gefundene Keywords</p>
                  <p style={{ margin: 0, fontSize: 28, fontWeight: 900, color: "#111", letterSpacing: -1 }}>342</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 7, background: "#f0fdf4", borderRadius: 100, padding: "5px 14px", border: "1px solid #bbf7d0" }}>
                  <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#16a34a" }}>Aktiv indexiert</span>
                </div>
              </div>
              <div>
                <h3 style={cardH3}>Digitale Sichtbarkeit</h3>
                <p style={cardP}>Ich positioniere dich genau dort, wo deine Zielgruppe aktiv nach Lösungen sucht.</p>
              </div>
            </div>
            </div>{/* /card3 wrapper */}

            {/* ── Card 4: Vollservice – status dashboard (bottom, spans 2 cols) ── */}
            <div data-anim="flip" style={{ gridColumn: "2 / 4", gridRow: "2", transitionDelay: "0.15s" }}>
            <div style={{
              background: "#f5f5f7", borderRadius: 20, padding: 28, boxShadow: cardShadow,
              animationName: "cardFloat", animationDuration: "18s",
              animationTimingFunction: "ease-in-out", animationIterationCount: "infinite",
              animationDelay: "4s", height: "100%",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, textTransform: "uppercase", margin: 0 }}>Projekt-Status</p>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#16a34a", letterSpacing: 1, textTransform: "uppercase" }}>Aktives Monitoring</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {[
                    { name: "Performance Check", status: "Aktiv"     },
                    { name: "Code-Qualität",      status: "Geprüft"  },
                    { name: "Content-Pflege",     status: "Läuft"    },
                  ].map(item => (
                    <div key={item.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#ebebed", borderRadius: 10, padding: "9px 14px" }}>
                      <span style={{ fontSize: 12, color: "#555", fontWeight: 500 }}>{item.name}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                        <span style={{ fontSize: 11, color: "#16a34a", fontWeight: 600 }}>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {[
                    { metric: "Erreichbar",  value: "24 / 7",   sub: "Support & Rückfragen"  },
                    { metric: "Reaktion",    value: "< 2h",     sub: "Antwortzeit garantiert" },
                    { metric: "Updates",     value: "Wöchentl.", sub: "Iterative Verbesserung" },
                  ].map(m => (
                    <div key={m.metric} style={{ background: "#ebebed", borderRadius: 10, padding: "9px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 11, color: "#999", fontWeight: 600 }}>{m.metric}</span>
                        <span style={{ fontSize: 13, fontWeight: 800, color: "#111" }}>{m.value}</span>
                      </div>
                      <p style={{ margin: "3px 0 0", fontSize: 10, color: "#bbb" }}>{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={cardH3}>Vollservice ohne Ablaufdatum</h3>
                <p style={cardP}>Von der Strategie bis zum laufenden Betrieb — ich bin dauerhaft dein digitaler Partner.</p>
              </div>
            </div>
            </div>{/* /card4 wrapper */}

          </div>
        </section>

        {/* ═══════════════════════════════════════
            CASE STUDIES
        ═══════════════════════════════════════ */}
        <section id="portfolio" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>Referenzen</Pill>
            <h2 style={h2}>Webprojekte mit messbaren Ergebnissen</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { tags: ["Kundenprojekt", "SaaS Landing Page"], title: "StampedApp", desc: "Eine moderne Website für eine digitale Stempel- und Loyalty-App. Der Fokus liegt auf schnellem Produktverständnis, klarer Nutzenkommunikation und einer starken Conversion-Strecke für Gastronomie-Betriebe.", branch: "SaaS / Loyalty", dauer: "1,5 Wochen", status: "Kundenprojekt", accent: "#eef2ff", emoji: "◈", image: "/stampedapp-moon (1).png", imageAlt: "StampedApp Kundenprojekt - moderne SaaS Website kaufen in Frankfurt für Gastronomie und Kundenbindung", url: "https://stampedapp.de/" },
              { tags: ["Kundenprojekt", "Business Website"], title: "MS-ONE GROUP", desc: "Eine serviceorientierte Website für Facility-, Objekt- und Handwerksleistungen mit klarer Leistungsstruktur, Vertrauenselementen, Prozessführung und Anfragefokus.", branch: "Facility Service", dauer: "6-7 Tage", status: "Kundenprojekt", accent: "#f0fdf4", emoji: "▦", imageAlt: "MS-ONE GROUP Kundenprojekt - günstige Business Website für Dienstleister in Frankfurt", url: "https://ms-onegroup.de/" },
              { tags: ["Kein Kundenprojekt", "Framer Website"], title: "moondesignz Project", desc: "Eine moderne Framer-Präsenz mit klarer visueller Führung und hochwertigem Motion-Gefühl. Dieses Projekt ist ein eigenes Design-/Showcase-Projekt und kein Kundenprojekt, deshalb auch kein SEO-Auftrag.", branch: "Design Portfolio", dauer: "5 Tage", status: "Kein Kundenprojekt · kein SEO-Auftrag", accent: "#f5f0ff", emoji: "◐", imageAlt: "moondesignz Project - Webdesign Showcase für moderne Webseiten in Frankfurt", url: "https://moondesignz-project.framer.website/" },
            ].map((cs, i) => (
              <div key={cs.title} data-anim="portfolio" className="resp-portfolio-row" style={{ background: "#fff", borderRadius: 20, boxShadow: cardShadow, display: "grid", gridTemplateColumns: "1fr 390px", alignItems: "center", overflow: "hidden", transitionDelay: `${i * 0.12}s` }}>
                <div className="portfolio-copy" style={{ padding: "32px 36px" }}>
                  <div className="portfolio-tags" style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
                    {cs.tags.map(t => <span className="portfolio-chip" key={t} style={{ background: "#f4f4f4", borderRadius: 100, padding: "5px 14px", fontSize: 12, fontWeight: 600, color: "#555" }}>{t}</span>)}
                  </div>
                  <h3 className="portfolio-title" style={{ fontWeight: 800, fontSize: 24, margin: "0 0 12px", letterSpacing: -0.5 }}>{cs.title}</h3>
                  <p className="portfolio-status" style={{ display: "inline-flex", background: cs.status === "Kundenprojekt" ? "#f0fdf4" : "#f4f4f4", color: cs.status === "Kundenprojekt" ? "#16a34a" : "#777", borderRadius: 100, padding: "5px 12px", fontSize: 12, fontWeight: 800, margin: "0 0 14px" }}>{cs.status}</p>
                  <p className="portfolio-desc" style={{ color: "#666", fontSize: 15, lineHeight: 1.65, margin: "0 0 24px", maxWidth: 440 }}>{cs.desc}</p>
                  <div className="portfolio-meta" style={{ display: "flex", gap: 32 }}>
                    <div className="portfolio-meta-item">
                      <p style={{ fontSize: 10, color: "#bbb", margin: "0 0 3px", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>Branche</p>
                      <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{cs.branch}</p>
                    </div>
                    <div className="portfolio-meta-item">
                      <p style={{ fontSize: 10, color: "#bbb", margin: "0 0 3px", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>Dauer</p>
                      <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{cs.dauer}</p>
                    </div>
                    <div className="portfolio-meta-item">
                      <p style={{ fontSize: 10, color: "#bbb", margin: "0 0 3px", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>Live</p>
                      <a href={cs.url} target="_blank" rel="noreferrer" style={{ fontSize: 14, fontWeight: 700, margin: 0, color: "#111", textDecoration: "none" }}>{cs.title} live ansehen</a>
                    </div>
                  </div>
                </div>
                <div className="portfolio-preview resp-portfolio-preview" style={{ background: cs.accent, position: "relative", overflow: "hidden", aspectRatio: "1080 / 1027", margin: 22, borderRadius: 18, boxShadow: "0 16px 42px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, color: "#111", fontWeight: 900 }}>
                  {"image" in cs && cs.image ? (
                    <Image src={cs.image} alt={cs.imageAlt} title={`${cs.title} - Webseiten Referenz Frankfurt`} width={1080} height={1027} sizes="(max-width: 900px) 0px, 390px" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 42%", display: "block", transform: "scale(1.18)" }} />
                  ) : (
                    cs.emoji
                  )}
                </div>
              </div>
            ))}
            <div data-anim="portfolio" style={{ display: "flex", justifyContent: "center", paddingTop: 10, transitionDelay: "0.36s" }}>
              <a href="/webseiten" style={{ background: "#111", color: "#fff", borderRadius: 100, padding: "14px 26px", fontSize: 14, fontWeight: 800, textDecoration: "none", boxShadow: "0 8px 28px rgba(0,0,0,0.18)" }}>
                Alle Webdesign Referenzen ansehen
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            KUNDENSTIMMEN
        ═══════════════════════════════════════ */}
        <section id="kundenstimmen" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>Kundenstimmen</Pill>
            <h2 style={h2}>Was meine Kunden sagen</h2>
            <p style={{ fontSize: 16, color: "#666", margin: "12px auto 0", maxWidth: 400 }}>Echte Ergebnisse. Echte Menschen.</p>
            <a href="https://g.page/r/CXXer2DOYCQZEBM/review" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 20, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 100, padding: "10px 20px", textDecoration: "none", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontWeight: 800, fontSize: 15, color: "#111" }}>5.0</span>
                <span style={{ display: "flex", gap: 2 }}>{[0,1,2,3,4].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: 14, lineHeight: 1 }}>★</span>)}</span>
                <span style={{ fontSize: 13, color: "#555", fontWeight: 600 }}>auf Google</span>
              </span>
              <span style={{ fontSize: 12, color: "#4285F4", fontWeight: 700, marginLeft: 2 }}>Jetzt bewerten →</span>
            </a>
          </div>

          <div className="resp-reviews" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            <div data-anim="zoom" style={{ background: "#fff", borderRadius: 22, boxShadow: "0 8px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", background: "#0a0a0a", aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid rgba(255,255,255,0.3)" }}>
                  <span style={{ fontSize: 20, marginLeft: 3 }}>▶</span>
                </div>
                <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "4px 10px" }}>
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>Video einbetten</span>
                </div>
              </div>
              <div style={{ padding: "22px 24px 26px" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>{[0,1,2,3,4].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}</div>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.7, margin: "0 0 18px", fontStyle: "italic" }}>„moondesignz hat meine Website komplett transformiert. Innerhalb von 2 Wochen hatte ich eine Seite, die wirklich konvertiert."</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>M</div>
                  <div><p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#111" }}>Max B.</p><p style={{ margin: 0, fontSize: 11, color: "#aaa" }}>CEO, Unfold Agency</p></div>
                </div>
              </div>
            </div>
            <div data-anim="up" style={{ background: "#fff", borderRadius: 22, boxShadow: "0 8px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)", padding: "30px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", transitionDelay: "0.12s" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ display: "flex", gap: 3 }}>{[0,1,2,3,4].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}</div>
                  <svg width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: 1 }}><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                </div>
                <p style={{ fontSize: 15, color: "#222", lineHeight: 1.75, margin: "0 0 20px", fontWeight: 500 }}>„Hab mich zwar nur beraten lassen, aber bin echt überrascht, wie schnell und klar er alles erklärt hat – und das mit 16. Hat mir super geholfen, Struktur in meine Website-Idee zu bringen. Vielen Dank nochmal!"</p>
                <div style={{ background: "#f0fdf4", borderRadius: 12, padding: "8px 14px", display: "inline-flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 13 }}>✅</span><span style={{ fontSize: 12, fontWeight: 700, color: "#16a34a" }}>Echte Google-Rezension</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 24 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#2d6a4f", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>A</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#111" }}>Alex Petrov</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#aaa" }}>2 Rezensionen · vor 9 Monaten</p>
                </div>
              </div>
            </div>
            <div data-anim="zoom" style={{ background: "#fff", borderRadius: 22, boxShadow: "0 8px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)", overflow: "hidden", display: "flex", flexDirection: "column", transitionDelay: "0.24s" }}>
              <div style={{ position: "relative", background: "#0a0a0a", aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid rgba(255,255,255,0.3)" }}>
                  <span style={{ fontSize: 20, marginLeft: 3 }}>▶</span>
                </div>
                <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "4px 10px" }}>
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>Video einbetten</span>
                </div>
              </div>
              <div style={{ padding: "22px 24px 26px" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>{[0,1,2,3,4].map(i => <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>★</span>)}</div>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.7, margin: "0 0 18px", fontStyle: "italic" }}>„Schnell, professionell und das Ergebnis übertrifft alle Erwartungen. Mein Shop hat jetzt eine echte Markenidentität."</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#10b981,#22c55e)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>J</div>
                  <div><p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#111" }}>Jonas F.</p><p style={{ margin: 0, fontSize: 11, color: "#aaa" }}>Inhaber, SecretPacks</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            TERMIN BUCHEN
        ═══════════════════════════════════════ */}
        <section id="termin" style={{ padding: "80px 24px 100px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>Erstgespräch</Pill>
            <h2 style={h2}>Kostenloses Erstgespräch mit deinem Webentwickler in Frankfurt</h2>
            <p style={{ fontSize: 16, color: "#666", margin: "12px auto 0", maxWidth: 420 }}>
              20 Minuten · kostenlos · unverbindlich · Zoom oder Google Meet
            </p>
          </div>

          <div data-anim="flip" style={{ background: "#fff", borderRadius: 24, boxShadow: "0 4px 40px rgba(0,0,0,0.08)", overflow: "hidden" }}>
            <div className="resp-booking-header" style={{ borderBottom: "1px solid #f0f0f0", padding: "20px 32px", display: "flex", alignItems: "center", gap: 16 }}>
              <Image src="/Moondesignz.png" alt="moondesignz Logo - Erstgespräch für Webdesign Frankfurt und günstige Webseiten" title="moondesignz Erstgespräch für Webseiten in Frankfurt" width={56} height={56} sizes="56px" loading="lazy" style={{ width: 56, height: 56, borderRadius: 12, objectFit: "contain", display: "block" }} />
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>Kostenloses Erstgespräch</p>
                <p style={{ margin: 0, fontSize: 13, color: "#888", marginTop: 2 }}>mit moondesignz · 20 Min</p>
              </div>
            </div>
            <div className="resp-booking" style={{ display: "grid", gridTemplateColumns: "220px 1fr 200px" }}>
              <div className="resp-booking-sidebar" style={{ borderRight: "1px solid #f0f0f0", padding: "28px 24px" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#bbb", textTransform: "uppercase", letterSpacing: 0.8, margin: "0 0 16px" }}>Details</p>
                {[
                  { icon: "⏱", text: "20 Minuten" },
                  { icon: "💻", text: "Zoom / Google Meet" },
                  { icon: "🆓", text: "Kostenlos & unverbindlich" },
                  { icon: "📍", text: "Online – weltweit" },
                ].map(it => (
                  <div key={it.text} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 14 }}>
                    <span style={{ fontSize: 15, flexShrink: 0 }}>{it.icon}</span>
                    <span style={{ fontSize: 13, color: "#555", lineHeight: 1.4 }}>{it.text}</span>
                  </div>
                ))}
                <div style={{ marginTop: 24, padding: "14px", background: "#f4f4f4", borderRadius: 12 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: "#333", margin: "0 0 6px" }}>Was ich bespreche:</p>
                  {["Deine Ziele & Marktposition", "Website-Analyse", "Nächste Schritte"].map(t => (
                    <p key={t} style={{ fontSize: 12, color: "#666", margin: "3px 0", display: "flex", gap: 6 }}>
                      <span style={{ color: "#22c55e", fontWeight: 700 }}>✓</span>{t}
                    </p>
                  ))}
                </div>
              </div>
              <div className="resp-booking-calendar" style={{ padding: "28px 28px", borderRight: "1px solid #f0f0f0" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                  <button
                    aria-label="Vorheriger Monat"
                    disabled={!canGoToPreviousMonth}
                    onClick={() => canGoToPreviousMonth && setCalendarMonth(addMonths(calendarMonthForView, -1))}
                    style={{ background: "none", border: "none", cursor: canGoToPreviousMonth ? "pointer" : "default", fontSize: 18, color: canGoToPreviousMonth ? "#888" : "#ddd", padding: 4 }}
                  >
                    ‹
                  </button>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>{MONTH_NAMES[calendarMonthForView.monthIndex]} {calendarMonthForView.year}</p>
                  <button
                    aria-label="Nächster Monat"
                    onClick={() => setCalendarMonth(addMonths(calendarMonthForView, 1))}
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#888", padding: 4 }}
                  >
                    ›
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 8 }}>
                  {DAYS_HEADER.map(d => (
                    <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "#aaa", padding: "4px 0" }}>{d}</div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
                  {calendarDays.map((date, idx) => {
                    const isPast  = date !== null && date.dateKey < todayDate;
                    const isToday = date?.dateKey === todayDate;
                    const isSel   = date?.dateKey === selectedDateForBooking;
                    const isAvail = date !== null && date.dateKey >= todayDate;
                    return (
                      <button
                        key={date?.dateKey ?? `empty-${idx}`}
                        aria-label={date ? formatBookingDate(date.dateKey) : undefined}
                        onClick={() => {
                          if (!isAvail || !date) return;
                          setSelectedDate(date.dateKey);
                          setSelectedTime(null);
                          setBookingState("idle");
                        }}
                        style={{
                          background: isSel ? "#111" : isToday ? "#f4f4f4" : "transparent",
                          color: isSel ? "#fff" : isPast && !isToday ? "#ccc" : date === null ? "transparent" : "#111",
                          border: "none", borderRadius: 8, padding: "7px 0", fontSize: 13,
                          fontWeight: isSel || isAvail ? 600 : 400,
                          cursor: isAvail ? "pointer" : "default", position: "relative", outline: "none",
                        }}
                        onMouseEnter={e => { if (isAvail && !isSel) e.currentTarget.style.background = "#f4f4f4"; }}
                        onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = isToday ? "#f4f4f4" : "transparent"; }}>
                        {date?.day ?? ""}
                        {isAvail && !isSel && (
                          <span style={{ position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: "#22c55e", display: "block" }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div style={{ padding: "28px 20px" }}>
                {bookingState === "success" ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#f0fdf4", border: "2px solid #22c55e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✓</div>
                    <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: "#111" }}>Termin bestätigt!</p>
                    <p style={{ margin: 0, fontSize: 12, color: "#888", lineHeight: 1.5 }}>Du bekommst eine Bestätigungsmail. 1 Stunde vor dem Termin und zu Beginn des Calls erhältst du automatisch den Zoom-Link per E-Mail.</p>
                  </div>
                ) : (
                  <>
                    <p style={{ margin: "0 0 6px", fontWeight: 700, fontSize: 14 }}>
                      {selectedDateForBooking ? formatBookingDate(selectedDateForBooking) : "Datum wählen"}
                    </p>
                    <p style={{ margin: "0 0 12px", fontSize: 12, color: "#aaa" }}>Verfügbare Zeiten</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                      {selectedDateForBooking && selectedDateForBooking >= todayDate ? TIME_SLOTS.map(t => {
                        const isSel = selectedTime === t;
                        return (
                          <button key={t} onClick={() => setSelectedTime(t)}
                            style={{ background: isSel ? "#111" : "#f4f4f4", color: isSel ? "#fff" : "#111", border: "none", borderRadius: 100, padding: "10px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", textAlign: "left", transition: "all .15s" }}
                            onMouseEnter={e => { if (!isSel) e.currentTarget.style.background = "#e8e8e8"; }}
                            onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = "#f4f4f4"; }}>
                            {t} Uhr
                          </button>
                        );
                      }) : (
                        <p style={{ color: "#ccc", fontSize: 13 }}>Bitte Datum wählen</p>
                      )}
                    </div>
                    {selectedTime && (
                      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                        <input type="text" placeholder="Dein Name" value={name} onChange={e => setName(e.target.value)}
                          style={{ border: "1px solid #e8e8e8", borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", width: "100%" }} />
                        <input type="email" placeholder="Deine E-Mail *" value={email} onChange={e => setEmail(e.target.value)}
                          style={{ border: `1px solid ${email && !isValidEmail(email) ? "#ef4444" : "#e8e8e8"}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", width: "100%" }} />
                        {email && !isValidEmail(email) && <p style={{ margin: "2px 0 0", fontSize: 11, color: "#ef4444" }}>Bitte gültige E-Mail-Adresse eingeben</p>}
                        <button onClick={bookAppointment} disabled={!name || !email || !isValidEmail(email) || bookingState === "loading"}
                          style={{ ...btnPrimary, justifyContent: "center", fontSize: 13, marginTop: 4, opacity: (!name || !email || !isValidEmail(email)) ? 0.4 : 1 }}>
                          {bookingState === "loading" ? "Wird gebucht …" : "Jetzt buchen →"}
                        </button>
                        {bookingState === "error" && (
                          <p style={{ color: "#ef4444", fontSize: 12, margin: 0, background: "#fff1f1", borderRadius: 8, padding: "8px 12px", lineHeight: 1.5 }}>
                            ⚠ {bookingError || "Buchung fehlgeschlagen."}
                          </p>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FAQ
        ═══════════════════════════════════════ */}
        <section id="faq" style={{ padding: "80px 24px", maxWidth: 760, margin: "0 auto" }}>
          <div data-anim="up" style={{ textAlign: "center", marginBottom: 52 }}>
            <Pill>FAQ</Pill>
            <h2 style={h2}>Häufige Fragen</h2>
            <p style={{ fontSize: 16, color: "#666", margin: "12px auto 0", maxWidth: 400 }}>Alles, was du vor dem Start wissen solltest.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { q: "Was kostet eine professionelle Website in Frankfurt?", a: "Die Kosten hängen vom Umfang ab. Eine Landing Page startet ab 800 €, eine komplette Business-Website ab 1.500 €. Im kostenlosen Erstgespräch erhältst du eine transparente Kalkulation – ohne versteckte Kosten." },
              { q: "Wie lange dauert die Entwicklung meiner Website?", a: "Eine Landing Page ist in 1–2 Wochen fertig, eine komplexe Website in 3–4 Wochen. KI-gestützte Prozesse machen die Entwicklung deutlich schneller als bei klassischen Agenturen." },
              { q: "Was bedeutet KI-gestütztes Webdesign?", a: "Ich nutze KI-Tools in meinem Design- und Entwicklungsprozess, um schneller, präziser und kreativer zu arbeiten. Das senkt Kosten und Entwicklungszeit – ohne Abstriche bei Qualität oder Individualität." },
              { q: "Welche Technologien verwendest du?", a: "Ich entwickle mit Next.js, React und TypeScript – dem modernen Standard für schnelle, SEO-optimierte Websites. Technisches SEO (Core Web Vitals, Ladezeiten, Struktur) ist dabei immer inklusive." },
              { q: "Bietest du auch laufende Betreuung nach dem Launch an?", a: "Ja. Jedes Projekt beinhaltet 30 Tage Support nach Launch. Darüber hinaus biete ich monatliche Betreuungspakete für Updates, Performance-Monitoring und kontinuierliche Optimierung." },
              { q: "Wie läuft die Zusammenarbeit ab?", a: "Nach dem kostenlosen Erstgespräch erstelle ich ein Angebot. Nach Freigabe: Strategie & Konzept → Design → Entwicklung → Review (2 Runden) → Launch. Du hast jederzeit Einblick in den aktuellen Stand." },
              { q: "Kann ich meine bestehende Website auch nur optimieren lassen?", a: "Absolut. Ich biete auch SEO-Audits, Performance-Optimierungen und UX-Verbesserungen für bestehende Websites an. Im Erstgespräch analysieren wir gemeinsam den größten Hebel für dein Wachstum." },
            ].map((faq, i) => (
              <div key={i} data-anim="up" style={{ background: "#fff", borderRadius: 16, boxShadow: cardShadow, overflow: "hidden", transitionDelay: `${i * 0.05}s` }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 16 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#111", lineHeight: 1.4 }}>{faq.q}</span>
                  <span style={{ fontSize: 20, color: "#aaa", flexShrink: 0, transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: "0 24px 22px" }}>
                    <p style={{ margin: 0, fontSize: 14, color: "#666", lineHeight: 1.75 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════
            KONTAKT
        ═══════════════════════════════════════ */}
        <section id="kontakt" style={{ padding: "80px 24px 100px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }} data-anim="up">
            <Pill>Kontakt</Pill>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, margin: "18px 0 14px", color: "#0a0a0a" }}>
              Lieber erst schreiben?
            </h2>
            <p style={{ fontSize: 16, color: "#666", maxWidth: 480, margin: "0 auto" }}>
              Kein Problem – schick mir eine Nachricht und ich melde mich innerhalb von 24 Stunden.
            </p>
          </div>

          <div className="resp-contact" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} data-anim="up">

            {/* Left info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { icon: "⚡", title: "Schnelle Antwort", text: "Ich antworte in der Regel innerhalb von wenigen Stunden." },
                { icon: "🎯", title: "Direkter Kontakt", text: "Kein Ticketsystem, kein Support-Team – du schreibst direkt mit mir." },
                { icon: "🤝", title: "Unverbindlich", text: "Jede Anfrage ist kostenlos und unverbindlich. Kein Druck." },
              ].map(({ icon, title, text }) => (
                <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: 14, color: "#111" }}>{title}</p>
                    <p style={{ margin: 0, fontSize: 13, color: "#888", lineHeight: 1.6 }}>{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right form */}
            <div style={{ background: "#fff", borderRadius: 24, padding: "36px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              {contactState === "sent" ? (
                <div style={{ textAlign: "center", padding: "32px 0" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#f0fdf4", border: "2px solid #86efac", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 16px" }}>✓</div>
                  <p style={{ fontWeight: 800, fontSize: 18, color: "#111", margin: "0 0 8px" }}>Nachricht gesendet!</p>
                  <p style={{ fontSize: 14, color: "#666", margin: 0 }}>Ich melde mich so schnell wie möglich bei dir.</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Name</label>
                      <input
                        type="text" placeholder="Max Mustermann"
                        value={contactName} onChange={e => setContactName(e.target.value)}
                        style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #e5e5e5", fontSize: 14, outline: "none", fontFamily: "inherit", background: "#fafafa", boxSizing: "border-box", transition: "border-color .15s" }}
                        onFocus={e => (e.target.style.borderColor = "#111")}
                        onBlur={e => (e.target.style.borderColor = "#e5e5e5")}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>E-Mail</label>
                      <input
                        type="email" placeholder="max@beispiel.de *"
                        value={contactEmail} onChange={e => setContactEmail(e.target.value)}
                        style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${contactEmail && !isValidEmail(contactEmail) ? "#ef4444" : "#e5e5e5"}`, fontSize: 14, outline: "none", fontFamily: "inherit", background: "#fafafa", boxSizing: "border-box", transition: "border-color .15s" }}
                        onFocus={e => (e.target.style.borderColor = contactEmail && !isValidEmail(contactEmail) ? "#ef4444" : "#111")}
                        onBlur={e => (e.target.style.borderColor = contactEmail && !isValidEmail(contactEmail) ? "#ef4444" : "#e5e5e5")}
                      />
                      {contactEmail && !isValidEmail(contactEmail) && <p style={{ margin: "4px 0 0", fontSize: 11, color: "#ef4444" }}>Bitte gültige E-Mail-Adresse eingeben</p>}
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#555", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Nachricht</label>
                    <textarea
                      placeholder="Ich bin auf der Suche nach einer neuen Website für mein Unternehmen..."
                      rows={5}
                      value={contactMessage} onChange={e => setContactMessage(e.target.value)}
                      style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #e5e5e5", fontSize: 14, outline: "none", fontFamily: "inherit", background: "#fafafa", resize: "vertical", boxSizing: "border-box", transition: "border-color .15s" }}
                      onFocus={e => (e.target.style.borderColor = "#111")}
                      onBlur={e => (e.target.style.borderColor = "#e5e5e5")}
                    />
                  </div>
                  {contactState === "error" && (
                    <p style={{ margin: 0, fontSize: 13, color: "#ef4444", background: "#fef2f2", padding: "10px 14px", borderRadius: 10 }}>{contactError}</p>
                  )}
                  <button
                    onClick={sendContact}
                    disabled={contactState === "sending" || !contactName || !contactEmail || !isValidEmail(contactEmail) || !contactMessage}
                    style={{ background: "#111", color: "#fff", border: "none", borderRadius: 100, padding: "14px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 18px rgba(0,0,0,0.18)", opacity: (contactState === "sending" || !contactName || !contactEmail || !isValidEmail(contactEmail) || !contactMessage) ? 0.45 : 1, transition: "opacity .15s" }}
                  >
                    {contactState === "sending" ? "Wird gesendet…" : "Nachricht senden →"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            BLOG
        ═══════════════════════════════════════ */}
        <section style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
          <div data-anim="up" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 40, flexWrap: "wrap", gap: 12 }}>
            <div>
              <Pill>Blog</Pill>
              <h2 style={{ ...h2, marginTop: 14 }}>Wissen, das hilft</h2>
            </div>
            <a href="/blog" style={{ fontSize: 14, fontWeight: 700, color: "#111", textDecoration: "none" }}>Alle Artikel →</a>
          </div>
          <div className="resp-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {[
              { title: "Warum viele Websites keine Kunden bringen", slug: "warum-websites-keine-kunden-bringen", tag: "Conversion", desc: "Eine schöne Website reicht nicht. Was wirklich entscheidet." },
              { title: "Die 7 häufigsten Fehler bei Unternehmenswebsites", slug: "fehler-unternehmenswebsites", tag: "Webdesign", desc: "Nach Dutzenden Projekten erkenne ich dieselben Muster." },
              { title: "Local SEO Frankfurt: Wie du bei Google gefunden wirst", slug: "local-seo-frankfurt", tag: "Local SEO", desc: "Google Business, NAP-Konsistenz und lokale Keywords erklärt." },
            ].map((a) => (
              <a key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ background: "#fff", borderRadius: 20, padding: "24px", boxShadow: cardShadow, border: "1px solid rgba(0,0,0,0.05)", height: "100%", display: "flex", flexDirection: "column" }}>
                  <span style={{ background: "#f4f4f4", borderRadius: 100, padding: "4px 12px", fontSize: 11, fontWeight: 700, color: "#666", display: "inline-block", marginBottom: 14 }}>{a.tag}</span>
                  <p style={{ margin: "0 0 10px", fontSize: 16, fontWeight: 700, color: "#0a0a0a", lineHeight: 1.35 }}>{a.title}</p>
                  <p style={{ margin: "0 0 0", fontSize: 13, color: "#888", lineHeight: 1.6, flex: 1 }}>{a.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FOOTER
        ═══════════════════════════════════════ */}
        <footer style={{ borderTop: "1px solid rgba(0,0,0,0.06)", padding: "28px 24px", background: "#f4f4f4" }}>
          <div className="resp-footer" style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div>
              <span style={{ fontWeight: 800, color: "#111", fontSize: 15, display: "block" }}>moondesignz</span>
              <a href="mailto:rechtliches@moondesignz.eu" style={{ fontSize: 12, color: "#bbb", textDecoration: "none" }}>rechtliches@moondesignz.eu</a>
            </div>
            <span style={{ fontSize: 13, color: "#aaa" }}>© 2026 moondesignz. Alle Rechte vorbehalten.</span>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ color: "#aaa", fontSize: 13, fontWeight: 600 }}>Teilen:</span>
              {[
                { label: "LinkedIn teilen", href: "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fmoondesignz.eu" },
                { label: "Facebook teilen", href: "https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fmoondesignz.eu" },
                { label: "X teilen", href: "https://twitter.com/intent/tweet?url=https%3A%2F%2Fmoondesignz.eu&text=Webdesign%20Frankfurt%20von%20moondesignz" },
                { label: "WhatsApp teilen", href: "https://wa.me/?text=Webdesign%20Frankfurt%20von%20moondesignz%3A%20https%3A%2F%2Fmoondesignz.eu" },
                { label: "Per E-Mail teilen", href: "mailto:?subject=Webdesign%20Frankfurt%20-%20moondesignz&body=Hier%20ist%20moondesignz%20f%C3%BCr%20Webdesign%20Frankfurt%3A%20https%3A%2F%2Fmoondesignz.eu" },
              ].map(l => (
                <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel={l.href.startsWith("http") ? "noreferrer" : undefined} style={{ color: "#aaa", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>{l.label}</a>
              ))}
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[
                { label: "Über Göktu Sen", href: "/ueber-mich" },
                { label: "Alle Webprojekte", href: "/webseiten" },
                { label: "Impressum moondesignz", href: "/impressum" },
                { label: "Datenschutz Hinweise", href: "/datenschutz" },
                { label: "Cookie Informationen", href: "/cookies" },
              ].map(l => (
                <a key={l.label} href={l.href} style={{ color: "#aaa", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>{l.label}</a>
              ))}
            </div>
          </div>
        </footer>

        <CookieNotice />

      </div>{/* /z-index wrapper */}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Radar widget – used by the SEO falling word
───────────────────────────────────────────── */
function RadarWidget({ size }: { size: number }) {
  const d = Math.round(size * 2.4); // ~26px for sz=11
  const sweepDur = "2.6s";
  const ring = (scale: number, i: number) => (
    <span key={i} style={{
      position: "absolute", borderRadius: "50%",
      border: "1px solid rgba(0,220,60,0.2)",
      top: `${((1 - scale) / 2) * 100}%`,
      left: `${((1 - scale) / 2) * 100}%`,
      width: `${scale * 100}%`,
      height: `${scale * 100}%`,
    }} />
  );
  return (
    <span style={{
      display: "inline-block", flexShrink: 0,
      width: d, height: d, borderRadius: "50%",
      background: "#061206",
      border: "1.5px solid rgba(0,220,60,0.35)",
      position: "relative", overflow: "hidden",
      verticalAlign: "middle",
    }}>
      {/* Concentric rings */}
      {[0.66, 0.34].map(ring)}
      {/* Crosshair H */}
      <span style={{ position: "absolute", top: "calc(50% - 0.5px)", left: 0, right: 0, height: 1, background: "rgba(0,220,60,0.2)" }} />
      {/* Crosshair V */}
      <span style={{ position: "absolute", left: "calc(50% - 0.5px)", top: 0, bottom: 0, width: 1, background: "rgba(0,220,60,0.2)" }} />
      {/* Conic sweep trail */}
      <span style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: "conic-gradient(from 0deg, transparent 66%, rgba(0,220,60,0.3) 88%, rgba(0,220,60,0.07) 100%)",
        animationName: "radarSweep",
        animationDuration: sweepDur,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
      }} />
      {/* Sweep arm line */}
      <span style={{
        position: "absolute",
        top: "calc(50% - 1px)", left: "50%",
        width: "47%", height: 2,
        background: "linear-gradient(to right, rgba(0,255,70,0.95), transparent)",
        transformOrigin: "left center",
        animationName: "radarSweep",
        animationDuration: sweepDur,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
      }} />
      {/* Blip 1 */}
      <span style={{
        position: "absolute", top: "27%", left: "63%",
        width: 5, height: 5, borderRadius: "50%",
        background: "#39ff60", boxShadow: "0 0 5px #39ff60",
        animationName: "radarBlip",
        animationDuration: sweepDur, animationDelay: "0.72s",
        animationIterationCount: "infinite",
      }} />
      {/* Blip 2 */}
      <span style={{
        position: "absolute", top: "63%", left: "26%",
        width: 4, height: 4, borderRadius: "50%",
        background: "#39ff60", boxShadow: "0 0 4px #39ff60",
        animationName: "radarBlip",
        animationDuration: sweepDur, animationDelay: "1.88s",
        animationIterationCount: "infinite",
      }} />
    </span>
  );
}

/* ─────────────────────────────────────────────
   Tiny shared sub-components (inline, no file)
───────────────────────────────────────────── */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "inline-block", background: "#fff", borderRadius: 100, padding: "6px 18px", fontSize: 13, fontWeight: 500, color: "#555", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 18 }}>
      {children}
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: cardShadow }}>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: 1.5, margin: "0 0 16px", textTransform: "uppercase", textAlign: "center" }}>
      {children}
    </p>
  );
}

/* ─── shared style consts ─── */
const cardShadow = "0 4px 20px rgba(0,0,0,0.06)";
const h2: React.CSSProperties = { fontSize: "clamp(26px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, margin: 0, color: "#0a0a0a" };
const cardH3: React.CSSProperties = { fontWeight: 700, fontSize: 17, margin: "0 0 8px" };
const cardP: React.CSSProperties = { color: "#666", fontSize: 14, lineHeight: 1.65, margin: 0 };
const vizBox: React.CSSProperties = { background: "#f4f4f4", borderRadius: 16, padding: 24, marginBottom: 24 };
