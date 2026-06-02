// components.jsx — reusable UI primitives for Srijau prototype.

const { useState, useEffect, useRef, useMemo } = React;

// ---- Lucide-as-React shim ------------------------------------------------
// The lucide UMD exposes icon data; lucide-react has no UMD build, so wrap
// the icon objects in a minimal React component.
function _renderLucideChild(child, i) {
  // child = [tagName, attrs] OR [tagName, attrs, children]
  if (!Array.isArray(child)) return null;
  const [tag, attrs, kids] = child;
  return React.createElement(
    tag,
    { key: i, ...attrs },
    ...(kids || []).map(_renderLucideChild)
  );
}
function _makeLucideComponent(name) {
  return function LucideIcon({ size = 24, color = "currentColor", strokeWidth = 2, style, ...rest }) {
    const lib = window.lucide && (window.lucide.icons || window.lucide);
    const kebab = name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    const icon = lib && (lib[name] || lib[kebab]);
    if (!icon) {
      return React.createElement("svg", { width: size, height: size, style, ...rest });
    }
    // icon shape varies between lucide versions:
    //   A) [tag, attrs, children]            — single root tuple
    //   B) [[tag, attrs], [tag, attrs], ...] — array of child tuples only
    let children;
    if (typeof icon[0] === "string") {
      // shape A — children at index 2
      children = icon[2] || [];
    } else {
      // shape B — the whole array is children
      children = icon;
    }
    return React.createElement(
      "svg",
      {
        width: size, height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style, ...rest
      },
      ...children.map(_renderLucideChild)
    );
  };
}
const LucideReact = new Proxy({}, {
  get(cache, name) {
    if (!cache[name]) cache[name] = _makeLucideComponent(name);
    return cache[name];
  }
});
window.LucideReact = LucideReact;

// ---- i18n helpers --------------------------------------------------------
const LangContext = React.createContext("id");
// HomeContext carries the app's “go to Beranda” handler so every Header-based
// screen gets a one-tap home button automatically (no prop threading).
const HomeContext = React.createContext(null);
window.HomeContext = HomeContext;
function useLang() {return React.useContext(LangContext);}
// useT() returns a translation function: t("Indonesian source") -> EN if lang === "en".
function useT() {
  const lang = useLang();
  return (s) => {
    if (lang !== "en") return s;
    if (s == null) return s;
    return window.STRINGS_EN && window.STRINGS_EN[s] || s;
  };
}
// Translate an object {id, en}; falls back to id field.
function trL(obj, lang) {
  if (!obj) return obj;
  if (typeof obj === "string") return obj;
  return lang === "en" && obj.en != null ? obj.en : obj.id;
}
// Resolve a localized story (uses STORIES_EN dict when lang is en).
function useLocalizedStory(story) {
  const lang = useLang();
  if (!story || lang !== "en") return story;
  const en = window.STORIES_EN && window.STORIES_EN[story.id];
  if (!en) return story;
  return { ...story, role: en.role || story.role, hook: en.hook || story.hook, body: en.body || story.body };
}
// Resolve a localized diagnostic question.
function useLocalizedDiagnostic(index) {
  const lang = useLang();
  const base = window.DIAGNOSTIC[index];
  if (lang !== "en") return base;
  const en = window.DIAGNOSTIC_EN && window.DIAGNOSTIC_EN[index];
  if (!en) return base;
  return { ...base, q: en.q, helper: en.helper, options: en.options || base.options };
}
// Map an ID answer label to its EN equivalent (for stable answer keys).
function localizedOptionFor(index, idOption) {
  const baseOpts = window.DIAGNOSTIC[index].options;
  const enOpts = window.DIAGNOSTIC_EN && window.DIAGNOSTIC_EN[index]?.options;
  const pos = baseOpts.indexOf(idOption);
  return enOpts && pos >= 0 ? enOpts[pos] : idOption;
}
window.LangContext = LangContext;
window.useLang = useLang;
window.useT = useT;
window.trL = trL;
window.useLocalizedStory = useLocalizedStory;
window.useLocalizedDiagnostic = useLocalizedDiagnostic;
window.localizedOptionFor = localizedOptionFor;

// Resolve a localized pathway (uses PATHWAYS_EN dict when lang is en).
function useLocalizedPathway(pathway) {
  const lang = useLang();
  if (!pathway || lang !== "en") return pathway;
  // reverse-lookup the pathway's key in window.PATHWAYS so we can index PATHWAYS_EN
  const key = Object.entries(window.PATHWAYS).find(([, v]) => v === pathway || v.title === pathway.title)?.[0];
  const en = key && window.PATHWAYS_EN && window.PATHWAYS_EN[key];
  if (!en) return pathway;
  // merge: keep numeric/structural fields from ID; replace display strings from EN
  return {
    ...pathway,
    title: en.title || pathway.title,
    badges: en.badges || pathway.badges,
    have: en.have || pathway.have,
    proof: en.proof || pathway.proof,
    need: (en.need || []).map((n, i) => ({
      ...(pathway.need[i] || {}),
      label: n.label,
      note: n.note != null ? n.note : pathway.need[i]?.note
    }))
  };
}
window.useLocalizedPathway = useLocalizedPathway;

// Viewport helper — true below `bp`px. Used by the responsive landing page to
// switch Stories / Expert Share between a swipe carousel (mobile) and a grid
// (desktop). NOT used inside the phone frame, which is always a narrow column.
function useIsMobile(bp = 640) {
  const [m, setM] = React.useState(typeof window !== "undefined" ? window.innerWidth < bp : false);
  React.useEffect(() => {
    const f = () => setM(window.innerWidth < bp);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, [bp]);
  return m;
}
window.useIsMobile = useIsMobile;

const {
  ArrowRight, ArrowLeft, Check, ChevronRight, ChevronLeft, ChevronDown, X, Bell, Bookmark, BookmarkCheck,
  Sun, Leaf, FileText, Recycle, Coins, Shirt, TreePine, Scale, Sparkles,
  Home, Briefcase, Compass, BarChart3, MapPin, Clock, GraduationCap,
  MessageCircle, Star, Heart, Share2, Trophy, Lock, Filter, Users, Send, Award,
  User, Settings, Globe, LogOut, CreditCard, Pencil, Crown, Receipt,
  ShieldCheck, Calendar, Upload, Bot, Mic, Gift, RefreshCw
} = LucideReact;

// ----- Icon resolver for stories ----------------------------------------
function StoryIcon({ name, size = 22, color = "#FBF8F0" }) {
  const map = { Sun, Leaf, FileText, Recycle };
  const Cmp = map[name] || Sun;
  return <Cmp size={size} color={color} strokeWidth={1.6} />;
}

// ----- Empty metric (pre-launch honesty placeholder) --------------------
// Used everywhere a number will eventually live. Calm & disciplined, not
// broken: hourglass/sprout glyph, label, an em-dash value, italic milestone.
function EmptyMetric({ label, caption, icon = "Hourglass" }) {
  const Cmp = LucideReact[icon] || LucideReact.Hourglass;
  return (
    <div style={{
      borderRadius: 14, border: "1px dashed var(--mist-light)",
      background: "rgba(154,147,135,.06)", padding: "10px 12px"
    }}>
      <div className="flex items-center gap-1.5">
        <Cmp size={14} color="var(--sage)" strokeWidth={1.8} />
        <span className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{label}</span>
      </div>
      <div className="font-display" style={{ fontSize: 22, color: "var(--mist-light)", lineHeight: 1, marginTop: 4 }}>—</div>
      {caption && <div className="mt-1" style={{ fontSize: 11, fontStyle: "italic", color: "var(--sage)", lineHeight: 1.35 }}>{caption}</div>}
    </div>);

}

// ----- Buttons -----------------------------------------------------------
function GoldButton({ children, onClick, full = false, icon = true, type = "button" }) {
  return (
    <button type={type} onClick={onClick} className={`btn btn-gold ${full ? "w-full" : ""}`}>
      {children}
      {icon && <ArrowRight size={18} strokeWidth={2.4} />}
    </button>);

}
function LeafButton({ children, onClick, full = false }) {
  return (
    <button onClick={onClick} className={`btn btn-leaf ${full ? "w-full" : ""}`}>
      {children}
    </button>);

}
function GhostButton({ children, onClick, full = false }) {
  return (
    <button onClick={onClick} className={`btn btn-ghost ${full ? "w-full" : ""}`}>
      {children}
    </button>);

}

// ----- Grains progress motif --------------------------------------------
function GrainProgress({ total, current }) {
  // current = index of the "current" step (0-indexed); steps < current are filled.
  return (
    <div className="grain-row">
      {Array.from({ length: total }).map((_, i) =>
      <div
        key={i}
        className={`grain-dot ${i < current ? "filled" : i === current ? "current" : ""}`}
        style={{ transform: `rotate(${i % 2 === 0 ? -8 : 6}deg)` }} />

      )}
    </div>);

}

// ----- Constraint pill --------------------------------------------------
function ConstraintPill({ label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className="pill"
      style={
      active ?
      { background: "var(--forest)", color: "var(--cream)", borderColor: "var(--forest)" } :
      undefined
      }>
      
      {label}
    </button>);

}

// ----- Tag (read-only constraint) ---------------------------------------
function ConstraintTag({ label }) {
  const variant =
  label === "Remote" || label === "Fleksibel" ? "pill-leaf" :
  label === "Didanai" ? "pill-gold" :
  label === "Pemula" ? "pill-clay" :
  "";
  return <span className={`pill ${variant}`}>{label}</span>;
}

// ----- Story card --------------------------------------------------------
function StoryCard({ story: rawStory, onOpen, delay = 0 }) {
  const t = useT();
  const story = useLocalizedStory(rawStory);
  return (
    <button
      onClick={() => onOpen(rawStory)}
      className="card anim-fade-up text-left w-full overflow-hidden flex flex-col"
      style={{ animationDelay: `${delay}ms`, padding: 0 }}>
      
      <div className="relative h-28" style={{ background: story.bg }}>
        <div className="grain" style={{ position: "absolute", inset: 0 }} />
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <span className="pill" style={{ background: "rgba(251,248,240,.85)", borderColor: "transparent" }}>
            <StoryIcon name={story.icon} size={14} color="#16402E" />
            {story.role.split("→")[1]?.trim() || story.role}
          </span>
        </div>
      </div>
      <div className="px-4 pt-3 pb-4">
        <div className="text-xs" style={{ color: "var(--leaf)", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase" }}>
          {story.name}, {story.age} · {story.city}
        </div>
        <div className="font-display mt-1" style={{ lineHeight: 1.25, color: "var(--forest)", textWrap: "pretty", fontSize: "14px" }}>
          "{story.hook}"
        </div>
        <div className="mt-3 flex items-center justify-between gap-1" style={{ color: "var(--clay)", fontSize: 13, fontWeight: 600 }}>
          <span className="flex items-center gap-1">{t("Baca kisahnya")} <ChevronRight size={14} /></span>
          <span className="flex items-center gap-1" style={{ color: "var(--sage)", fontWeight: 400, fontSize: 11 }}><Clock size={11} /> 2 menit</span>
        </div>
      </div>
    </button>);

}

// ----- Expert card -------------------------------------------------------
// Expert Share pieces: practitioner Q&A, visually distinct from StoryCard.
// No "match %"; instead a portrait avatar, role/org credential and a pull quote.
function ExpertCard({ expert, onOpen, delay = 0 }) {
  const t = useT();
  const lang = useLang();
  const role = trL(expert.role, lang);
  const field = trL(expert.field, lang);
  const hook = trL(expert.hook, lang);
  return (
    <button
      onClick={() => onOpen(expert)}
      className="card anim-fade-up text-left w-full overflow-hidden flex flex-col"
      style={{ animationDelay: `${delay}ms`, padding: 0 }}>
      
      <div className="relative px-4 pt-4 pb-3 flex items-center gap-3" style={{ background: expert.bg }}>
        <div className="grain" style={{ position: "absolute", inset: 0 }} />
        <div className="relative" style={{
          width: 52, height: 52, borderRadius: 16, flexShrink: 0,
          background: "rgba(255,254,250,.16)", border: "1.5px solid rgba(255,254,250,.5)",
          display: "grid", placeItems: "center", backdropFilter: "blur(2px)"
        }}>
          <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 26, lineHeight: 1 }}>{expert.initials}</span>
        </div>
        <div className="relative" style={{ minWidth: 0 }}>
          <div className="text-[10px] uppercase tracking-wider flex items-center gap-1" style={{ color: "rgba(255,254,250,.82)", fontWeight: 700 }}>
            <Sparkles size={11} /> {t("Expert Share")}
          </div>
          <div className="font-display" style={{ fontSize: 18, color: "var(--ivory)", lineHeight: 1.15 }}>{expert.name}</div>
          <div className="text-[12px]" style={{ color: "rgba(255,254,250,.85)", lineHeight: 1.25 }}>
            {role} · {expert.org.split("—")[0].trim()}
          </div>
        </div>
      </div>
      <div className="px-4 pt-3 pb-4">
        <span className="pill pill-leaf" style={{ fontSize: 10 }}><StoryIcon name={expert.icon} size={12} color="var(--srijau-forest)" /> {field}</span>
        <div className="serif-accent mt-2" style={{ lineHeight: 1.3, color: "var(--srijau-wine)", textWrap: "pretty", fontSize: "15px" }}>
          “{hook}”
        </div>
        <div className="mt-3 flex items-center gap-1" style={{ color: "var(--clay)", fontSize: 13, fontWeight: 600 }}>
          {t("Baca wawancara")} <ChevronRight size={14} />
        </div>
      </div>
    </button>);

}
function JobCard({ job, onOpen }) {
  const stale = job.stale;
  const verified = job.verified === "mitra";
  return (
    <button onClick={onOpen} className="card w-full text-left p-4 flex flex-col gap-2 anim-fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.25 }}>
            {job.title}
          </div>
          <div className="text-sm mt-0.5 flex items-center gap-1.5 flex-wrap" style={{ color: "var(--leaf)" }}>
            <span>{job.org}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 700,
              padding: "2px 8px", borderRadius: 999,
              background: verified ? "rgba(46,105,81,.10)" : "rgba(200,155,92,.16)",
              color: verified ? "var(--srijau-forest)" : "#6b4a1e",
              border: `1px solid ${verified ? "rgba(46,105,81,.3)" : "rgba(200,155,92,.5)"}`,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: verified ? "var(--daun-vital)" : "var(--gold)" }} />
              {verified ? "Verified mitra" : "Listing mitra"}
            </span>
          </div>
        </div>
        <div className="text-right" style={{ flexShrink: 0 }}>
          <div className="font-display" style={{ fontSize: 22, color: "var(--clay)", lineHeight: 1 }}>
            {job.match}<span style={{ fontSize: 13, color: "var(--sage)" }}>%</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)" }}>match</div>
        </div>
      </div>
      <div className="flex items-center gap-1.5" style={{ color: "var(--sage)", fontSize: 12 }}>
        <MapPin size={12} /> {job.city} · {job.workType} · {job.commitment}
      </div>

      {/* Trust signals */}
      <div className="flex flex-col gap-1 mt-0.5" style={{ fontSize: 11.5, color: "var(--sage)" }}>
        <div className="flex items-center gap-1.5">
          <Calendar size={11} /> Diposting {job.posted}
        </div>
        <div className="flex items-center gap-1.5" style={stale ? { color: "var(--clay)", fontWeight: 600 } : {}}>
          <RefreshCw size={11} /> {stale ? "Tidak ada update 30+ hari" : `Update terakhir: ${job.updated}`}
        </div>
        <div className="flex items-center gap-1.5">
          <Briefcase size={11} /> Lewat: {job.source}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-1">
        {job.tags.map((t) => <ConstraintTag key={t} label={t} />)}
      </div>
    </button>);

}

// ----- Course card -------------------------------------------------------
function CourseCard({ course, onOpen }) {
  return (
    <button onClick={onOpen} className="card w-full text-left p-4 flex flex-col gap-2 anim-fade-up">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.25 }}>
            {course.title}
          </div>
          <div className="text-sm mt-0.5 flex items-center gap-1.5" style={{ color: "var(--leaf)" }}>
            <Clock size={13} /> {course.weeks}
          </div>
        </div>
        <GraduationCap size={20} color="var(--clay)" />
      </div>
      <div className="text-sm" style={{ color: "var(--ink)" }}>{course.price}</div>
      <div className="flex flex-wrap gap-1.5 mt-1">
        {course.tags.map((t) => <ConstraintTag key={t} label={t} />)}
      </div>
    </button>);

}

// ----- Bottom tab bar ----------------------------------------------------
function TabBar({ tab, setTab }) {
  const t = useT();
  const items = [
  { key: "home", label: "Beranda", Icon: Home },
  { key: "opps", label: "Peluang", Icon: Compass },
  { key: "mentor", label: "Mentor", Icon: Users },
  { key: "journey", label: "Perjalananku", Icon: Trophy },
  { key: "profile", label: "Profil", Icon: User }];

  return (
    <nav
      className="absolute bottom-0 left-0 right-0 flex items-stretch justify-around"
      style={{
        background: "rgba(251,248,240,.92)",
        backdropFilter: "blur(14px) saturate(140%)",
        borderTop: "1px solid var(--mist)",
        paddingBottom: "max(env(safe-area-inset-bottom), 8px)",
        zIndex: 30
      }}>
      
      {items.map(({ key, label, Icon }) => {
        const active = tab === key;
        return (
          <button
            key={key}
            onClick={() => setTab(key)}
            className="flex flex-col items-center gap-1 pt-2.5 pb-1.5 flex-1"
            style={{ color: active ? "var(--forest)" : "var(--sage)" }}>
            
            <Icon size={22} strokeWidth={active ? 2.2 : 1.6} />
            <span className="text-[11px]" style={{ fontWeight: active ? 700 : 500 }}>{t(label)}</span>
            <span style={{
              width: 16, height: 3, borderRadius: 999,
              background: active ? "var(--gold)" : "transparent",
              marginTop: 1
            }} />
          </button>);

      })}
    </nav>);

}

// ----- Header ------------------------------------------------------------
// onHome (optional) renders a persistent "Beranda" button so every overlay
// screen has a one-tap path back to the app home, alongside the back arrow.
function Header({ title, onBack, right, onHome }) {
  const t = useT();
  const ctxHome = React.useContext(HomeContext);
  // Explicit prop wins; otherwise auto-show on deeper pages (those with a back
  // arrow). Top-level tab screens already have the bottom bar, so skip them.
  const home = onHome !== undefined ? onHome : (onBack ? ctxHome : null);
  return (
    <div
      className="sticky top-0 flex items-center justify-between px-4 py-3"
      style={{
        background: "rgba(251,248,240,.92)",
        backdropFilter: "blur(14px) saturate(140%)",
        borderBottom: "1px solid var(--mist)",
        zIndex: 20
      }}>
      
      <div className="flex items-center gap-2 min-w-0">
        {onBack &&
        <button onClick={onBack} className="p-1.5 -ml-1.5 rounded-full" style={{ color: "var(--forest)", flexShrink: 0 }}>
            <ArrowLeft size={20} />
          </button>
        }
        <div className="font-display truncate" style={{ fontSize: 18, color: "var(--forest)" }}>{title}</div>
      </div>
      <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
        {right}
        {home &&
        <button onClick={home} className="flex items-center gap-1.5" style={{
          padding: "7px 12px", borderRadius: 999, minHeight: 36,
          border: "1px solid var(--mist)", background: "var(--ivory)",
          color: "var(--forest)", fontWeight: 600, fontSize: 12.5
        }}>
            <Home size={14} strokeWidth={2} /> {t("Beranda")}
          </button>
        }
      </div>
    </div>);

}

// ----- WhatsApp toast ----------------------------------------------------
function WhatsAppToast({ message, name, onAct, onClose, ctaLabel = "Kirim linknya" }) {
  return (
    <div
      className="toast-in absolute left-4 right-4"
      style={{ bottom: 96, zIndex: 50 }}>
      
      <div className="card p-3 flex gap-3 items-start" style={{ borderColor: "rgba(37,211,102,.35)", background: "var(--cream)" }}>
        <div
          className="flex items-center justify-center"
          style={{ width: 40, height: 40, borderRadius: 999, background: "var(--whatsapp)", flexShrink: 0 }}>
          
          <MessageCircle size={20} color="white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 600 }}>
            WhatsApp · Srijau
          </div>
          <div className="text-sm mt-0.5" style={{ color: "var(--ink)", lineHeight: 1.35 }}>
            Hai <b>{name}</b>, {message}
          </div>
          <div className="flex gap-2 mt-2.5">
            <button className="btn btn-whatsapp" style={{ padding: "8px 12px", fontSize: 13, borderRadius: 10 }} onClick={onAct}>
              {ctaLabel}
            </button>
            <button onClick={onClose} className="text-xs" style={{ color: "var(--sage)", fontWeight: 600 }}>
              Nanti saja
            </button>
          </div>
        </div>
        <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-0.5">
          <X size={16} />
        </button>
      </div>
    </div>);

}

// ----- Funnel-stage dev indicator ---------------------------------------
function StageIndicator({ stage }) {
  return (
    <div
      className="absolute"
      style={{
        top: 8, right: 10,
        fontSize: 10,
        padding: "4px 8px",
        borderRadius: 999,
        background: "rgba(22,64,46,.85)",
        color: "var(--gold-soft)",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        letterSpacing: ".06em",
        textTransform: "uppercase",
        zIndex: 40,
        boxShadow: "0 4px 10px rgba(22,64,46,.25)"
      }}>
      
      ● BETA VERSION
    </div>);

}

Object.assign(window, {
  GoldButton, LeafButton, GhostButton,
  GrainProgress, ConstraintPill, ConstraintTag,
  StoryCard, JobCard, CourseCard, ExpertCard, EmptyMetric,
  TabBar, Header, WhatsAppToast, StageIndicator, StoryIcon,
  // re-export icons used elsewhere
  ArrowRight, ArrowLeft, Check, ChevronRight, ChevronLeft, ChevronDown, X, Bookmark, BookmarkCheck,
  Sun, Leaf, FileText, Sparkles, Home, Briefcase, Compass, BarChart3,
  MapPin, Clock, GraduationCap, MessageCircle, Star, Heart, Share2, Trophy,
  Lock, Filter, Users, Send, Award, Bell,
  User, Settings, Globe, LogOut, CreditCard, Pencil, Crown, Receipt,
  ShieldCheck, Calendar, Upload, Bot, Mic, Gift, RefreshCw
});