// ecopulse.jsx — EcoPulse: an EXCLUSIVE capability for the Profesional tier.
// A soft cascade — thin signal on the landing page, a natural extension of the
// Profesional experience (Beranda strip + Raport "Dampak Daerah" + N23 Hub +
// N24 report flow + N25 action flow). Zero footprint for other tiers.
// Built only from DeCarbonHub DS tokens + existing prototype primitives.

// ── verification grammar (🟡 self · 🟢 partner · 🔵 audit) ────────────────
const ECO_VERIF = {
  self:    { dot: "var(--gold)",          label: { id: "Diisi sendiri",       en: "Self-reported" } },
  partner: { dot: "var(--srijau-forest)", label: { id: "Tervalidasi komunitas", en: "Community-validated" } },
  audit:   { dot: "#2A6FDB",              label: { id: "Audit pihak ketiga",  en: "Third-party audited" } },
};

function EcoVChip({ v = "self", lang, compact = false }) {
  const info = ECO_VERIF[v] || ECO_VERIF.self;
  return (
    <span className="inline-flex items-center gap-1.5" style={{
      padding: compact ? "2px 8px" : "3px 9px", borderRadius: 999,
      fontSize: compact ? 10 : 10.5, fontWeight: 700,
      background: "var(--ivory)", border: `1px solid ${info.dot}`, color: "var(--ink)",
    }}>
      <span style={{ width: 7, height: 7, borderRadius: 999, background: info.dot }} />
      {trL(info.label, lang)}
    </span>
  );
}

// ── data ──────────────────────────────────────────────────────────────────
const ECO = {
  reportCategories: [
    { key: "sampah",  id: "Sampah",            en: "Waste",            icon: "Trash2",   tone: "var(--clay)" },
    { key: "banjir",  id: "Banjir / drainase", en: "Flood / drainage", icon: "Droplets", tone: "#2A6FDB" },
    { key: "pohon",   id: "Pohon / taman",     en: "Trees / parks",    icon: "TreePine", tone: "var(--srijau-forest)" },
    { key: "udara",   id: "Polusi udara",      en: "Air pollution",    icon: "Wind",     tone: "var(--sage)" },
    { key: "air",     id: "Polusi air",        en: "Water pollution",  icon: "Droplet",  tone: "#2A6FDB" },
    { key: "lain",    id: "Lainnya",           en: "Other",            icon: "CircleDot", tone: "var(--clay)" },
  ],
  severity: [
    { key: "ringan", id: "Ringan", en: "Minor",    tone: "var(--srijau-forest)" },
    { key: "sedang", id: "Sedang", en: "Moderate", tone: "var(--gold)" },
    { key: "berat",  id: "Berat",  en: "Severe",   tone: "var(--clay)" },
  ],
  actionCategories: [
    { key: "pilah",     id: "Pilah sampah",        en: "Sort waste",     icon: "Recycle" },
    { key: "energi",    id: "Hemat energi",        en: "Save energy",    icon: "Zap" },
    { key: "kompos",    id: "Kompos",              en: "Compost",        icon: "Sprout" },
    { key: "walk",      id: "Walk / bike-to-work", en: "Walk / bike",    icon: "Bike" },
    { key: "bank",      id: "Bank sampah",         en: "Waste bank",     icon: "Package" },
    { key: "tanam",     id: "Tanam pohon",         en: "Plant trees",    icon: "TreePine" },
    { key: "komunitas", id: "Aksi komunitas",      en: "Community",      icon: "Users" },
    { key: "lain",      id: "Lainnya",             en: "Other",          icon: "Leaf" },
  ],
  cities: ["Palembang", "Jakarta", "Bandung", "Surabaya", "Yogyakarta"],
  stats: { reports: 4, reportsVerified: 2, actions: 7, actionsVerified: 5, inRaport: 3, wasteKg: 120, peopleReached: 47, partners: 2 },
  // Contributions already promoted to the Raport (seed for live state).
  contributions: [
    { id: "eco-seed-1", v: "partner", kind: "report", date: { id: "Mei 2026", en: "May 2026" }, t: { id: "Tumpukan sampah Sungai Musi dilaporkan", en: "Musi River waste pile reported" },
      loc: "Palembang", cat: { id: "Sampah", en: "Waste" }, sev: { id: "Berat", en: "Severe" },
      detail: { id: "Tumpukan sampah menutup bantaran sungai sepanjang ±30 meter di dekat Pasar 16 Ilir.", en: "Waste pile blocking ±30m of riverbank near Pasar 16 Ilir." } },
    { id: "eco-seed-2", v: "partner", kind: "action", date: { id: "Apr 2026", en: "Apr 2026" }, t: { id: "Pilah sampah RT 04 — 23kg organik dikompos", en: "Sorted waste RT 04 — 23kg composted" },
      loc: "Palembang", cat: { id: "Pilah sampah", en: "Sort waste" },
      detail: { id: "Memilah & mengompos 23 kg sampah organik selama 1 bulan bersama 8 warga RT 04.", en: "Sorted & composted 23kg of organic waste over a month with 8 RT 04 residents." } },
    { id: "eco-seed-3", v: "self", kind: "action", date: { id: "Mar 2026", en: "Mar 2026" }, t: { id: "Hemat energi AC kantor — turun 28% tagihan", en: "Office AC saving — 28% lower bill" },
      loc: "Palembang", cat: { id: "Hemat energi", en: "Save energy" },
      detail: { id: "Set AC kantor ke 25°C & matikan saat istirahat — tagihan listrik unit turun 28%.", en: "Set office AC to 25°C & off at breaks — unit electricity bill down 28%." } },
  ],
};

// live-state helpers — ids + a "this month" label so new submissions feel real
let _ecoSeq = 0;
function ecoGenId() { _ecoSeq += 1; return `eco-${Date.now()}-${_ecoSeq}`; }
function ecoNowLabel() {
  const mId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const mEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const d = new Date();
  return { id: `${mId[d.getMonth()]} ${d.getFullYear()}`, en: `${mEn[d.getMonth()]} ${d.getFullYear()}` };
}
function ecoSeed() { return ECO.contributions.map((c) => ({ ...c })); }

// ── small stylized region map (placeholder, branded — not a real geo map) ──
function EcoMiniMap({ city = "Palembang", lang, pins = 3 }) {
  const L = (id, en) => (lang === "en" ? en : id);
  return (
    <div style={{
      position: "relative", height: 168, borderRadius: 18, overflow: "hidden",
      background: "linear-gradient(160deg, #EAF1EC 0%, #F4EFE6 100%)",
      border: "1px solid var(--mist)",
    }}>
      <svg viewBox="0 0 320 168" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* soft land blocks */}
        <path d="M-10 70 Q70 40 150 64 T330 56 V180 H-10 Z" fill="rgba(46,105,81,.10)" />
        <path d="M-10 110 Q90 92 180 110 T330 100 V180 H-10 Z" fill="rgba(46,105,81,.07)" />
        {/* the river (Musi) */}
        <path d="M-10 120 Q60 96 130 116 T210 104 Q260 96 330 118" fill="none" stroke="#2A6FDB" strokeOpacity="0.35" strokeWidth="11" strokeLinecap="round" />
        <path d="M-10 120 Q60 96 130 116 T210 104 Q260 96 330 118" fill="none" stroke="#2A6FDB" strokeOpacity="0.18" strokeWidth="22" strokeLinecap="round" />
        {/* grid hint */}
        {[40, 120, 200, 280].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="168" stroke="rgba(26,22,18,.04)" strokeWidth="1" />)}
      </svg>
      {/* pins */}
      {[{ x: "26%", y: "38%" }, { x: "58%", y: "62%" }, { x: "78%", y: "34%" }].slice(0, pins).map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: "translate(-50%,-100%)" }}>
          <div style={{
            width: 14, height: 14, borderRadius: "50% 50% 50% 0", transform: "rotate(45deg)",
            background: i === 0 ? "var(--clay)" : "var(--srijau-forest)",
            boxShadow: "0 3px 8px rgba(26,22,18,.25)", border: "1.5px solid var(--ivory)",
          }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 12, bottom: 12 }}>
        <span className="pill" style={{ background: "rgba(255,254,250,.92)", borderColor: "transparent", fontSize: 11, backdropFilter: "blur(6px)" }}>
          <LucideReact.MapPin size={12} color="var(--clay)" /> {city}
        </span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  LANDING — thin signal strip (between S4 and S5) + learn-more modal
// ════════════════════════════════════════════════════════════════════════
function EcoLandingStrip({ lang, onLearnMore }) {
  const L = (id, en) => (lang === "en" ? en : id);
  return (
    <section className="mx-auto px-5" style={{ maxWidth: 1100 }}>
      <div className="card" style={{
        borderLeft: "3px solid var(--srijau-leaf)",
        background: "var(--cream)", padding: "18px 22px",
        display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 24px",
      }}>
        <div style={{ flex: "1 1 420px", minWidth: 260 }}>
          <div className="flex items-center gap-2" style={{ color: "var(--srijau-forest)", fontWeight: 700, fontSize: 12.5, letterSpacing: ".02em" }}>
            <LucideReact.Sprout size={16} color="var(--srijau-leaf)" />
            {L("Sedang kami kembangkan — EcoPulse", "In development — EcoPulse")}
          </div>
          <p className="mt-1.5" style={{ color: "var(--ink)", fontSize: 14.5, lineHeight: 1.5, textWrap: "pretty", maxWidth: 640 }}>
            {L("Tempat perempuan profesional mengubah kepedulian terhadap daerahnya menjadi portofolio dampak yang terukur. Hadir dulu untuk tier Profesional sebagai uji coba awal.",
               "Where professional women turn care for their region into a measurable impact portfolio. Available first to the Pro tier as an early pilot.")}
          </p>
        </div>
        <button onClick={onLearnMore} className="flex items-center gap-1.5" style={{ color: "var(--srijau-leaf)", fontWeight: 600, fontSize: 13.5, flexShrink: 0 }}>
          {L("Pelajari lebih lanjut", "Learn more")} <LucideReact.ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}

function EcoLearnMoreModal({ lang, onClose, onSeePricing }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const paras = [
    {
      h: L("Apa itu", "What it is"),
      b: L("EcoPulse adalah kapabilitas baru yang memungkinkan perempuan profesional melaporkan masalah lingkungan di daerahnya, mencatat aksi hijau yang sudah dilakukan, dan memasukkan kontribusi itu ke dalam Raport Srijau mereka — sebagai bukti dampak nyata selain pencapaian karier.",
         "EcoPulse is a new capability that lets professional women report environmental issues in their region, log green actions they've taken, and bring those contributions into their Srijau Report — as proof of real impact beyond career milestones."),
    },
    {
      h: L("Kenapa untuk Profesional dulu", "Why the Pro tier first"),
      b: L("Kami mulai dari yang paling siap. Profesional perempuan sudah punya kapasitas, jaringan, dan perspektif untuk berkontribusi struktural di kotanya. Tahap ini adalah uji coba awal — kami pelajari pola kontribusinya sebelum membuka ke tier lain.",
         "We start with those most ready. Professional women already have the capacity, network, and perspective to contribute structurally in their cities. This is an early pilot — we study the patterns before opening it to other tiers."),
    },
    {
      h: L("Kapan tersedia", "When it's available"),
      b: L("Sudah aktif sekarang untuk pengguna tier Profesional sebagai fase awal. Kami akan publikasi pembelajaran kami secara terbuka.",
         "Active now for Pro-tier users as an early phase. We'll publish what we learn openly."),
    },
  ];
  return (
    <div className="survey-overlay" onClick={onClose}>
      <div className="survey-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520, maxHeight: 640, display: "flex", flexDirection: "column" }}>
        <div className="grain" style={{ position: "relative", padding: "26px 24px 22px", background: "var(--gradient-srijau)", flexShrink: 0 }}>
          <button onClick={onClose} className="absolute" style={{ top: 16, right: 16, color: "rgba(255,254,250,.85)" }}><LucideReact.X size={22} /></button>
          <div className="flex items-center gap-1.5" style={{ color: "var(--srijau-gold-soft)", fontWeight: 700, fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase" }}>
            <LucideReact.Sprout size={14} /> {L("Kapabilitas dalam pengembangan", "Capability in development")}
          </div>
          <div className="font-display mt-2" style={{ fontSize: 27, color: "var(--ivory)", letterSpacing: "-.01em", lineHeight: 1.08 }}>
            EcoPulse
          </div>
          <div className="serif-accent mt-0.5" style={{ fontSize: 18, color: "var(--srijau-gold-soft)" }}>
            {L("Daerahmu, dampakmu.", "Your region, your impact.")}
          </div>
        </div>
        <div className="scroll-area" style={{ flex: 1, padding: "20px 24px 8px" }}>
          {paras.map((p, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{p.h}</div>
              <p className="mt-1.5" style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--ink)", textWrap: "pretty" }}>{p.b}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3" style={{ padding: "14px 24px calc(16px + env(safe-area-inset-bottom))", borderTop: "1px solid var(--mist)", flexShrink: 0 }}>
          <button onClick={onClose} className="btn btn-ghost" style={{ fontSize: 14 }}>{L("Tutup", "Close")}</button>
          <button onClick={onSeePricing} className="flex items-center gap-1.5" style={{ color: "var(--srijau-wine)", fontWeight: 600, fontSize: 13.5 }}>
            {L("Lihat tier Profesional", "See the Pro tier")} <LucideReact.ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  BERANDA STRIP (Journey tab, Profesional only) — support, not a CTA
// ════════════════════════════════════════════════════════════════════════
function EcoBerandaStrip({ lang, onOpen, onReport, onAction }) {
  const L = (id, en) => (lang === "en" ? en : id);
  return (
    <div className="card anim-fade-up" style={{ borderLeft: "3px solid var(--srijau-leaf)", background: "var(--cream)", padding: 14 }}>
      <div role="button" tabIndex={0} onClick={onOpen} className="flex items-center gap-3" style={{ cursor: "pointer" }}>
        <div style={{
          width: 44, height: 44, borderRadius: 13, flexShrink: 0, display: "grid", placeItems: "center",
          background: "rgba(46,105,81,.10)", border: "1px solid rgba(46,105,81,.22)",
        }}>
          <LucideReact.Sprout size={22} color="var(--srijau-leaf)" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="font-display" style={{ fontSize: 15.5, color: "var(--forest)", lineHeight: 1.15 }}>
            EcoPulse — <span className="serif-accent" style={{ color: "var(--srijau-wine)" }}>{L("daerahmu, dampakmu", "your region, your impact")}</span>
          </div>
          <div className="text-[12px] mt-0.5" style={{ color: "var(--sage)" }}>
            {L("Laporkan masalah · Catat aksi · Masuk Raport", "Report issues · Log actions · Into your Report")}
          </div>
        </div>
        <span className="flex items-center gap-1 flex-shrink-0" style={{ color: "var(--srijau-leaf)", fontWeight: 600, fontSize: 12.5 }}>
          {L("Lihat", "Open")} <LucideReact.ArrowRight size={14} />
        </span>
      </div>
      {/* quick actions — add a report / action straight from the Beranda */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        <button onClick={onReport} className="flex items-center justify-center gap-1.5" style={{
          padding: "9px 10px", borderRadius: 12, minHeight: 40, fontSize: 12.5, fontWeight: 700,
          border: "1.5px solid rgba(123,45,63,.35)", background: "var(--ivory)", color: "var(--clay)",
        }}>
          <LucideReact.AlertCircle size={15} /> {L("Laporkan masalah", "Report issue")}
        </button>
        <button onClick={onAction} className="flex items-center justify-center gap-1.5" style={{
          padding: "9px 10px", borderRadius: 12, minHeight: 40, fontSize: 12.5, fontWeight: 700,
          border: "1.5px solid rgba(46,105,81,.35)", background: "var(--ivory)", color: "var(--srijau-forest)",
        }}>
          <LucideReact.Sprout size={15} /> {L("Catat aksi", "Log action")}
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  WELCOME MODAL (once per session, in-memory)
// ════════════════════════════════════════════════════════════════════════
function EcoWelcomeModal({ lang, onStart, onLater }) {
  const L = (id, en) => (lang === "en" ? en : id);
  return (
    <div className="absolute inset-0 z-60" style={{ display: "grid", placeItems: "center", padding: 22 }}>
      <div onClick={onLater} style={{ position: "absolute", inset: 0, background: "rgba(26,22,18,.5)" }} />
      <div className="anim-scale-in" style={{ position: "relative", width: "100%", maxWidth: 340, background: "var(--cream)", borderRadius: 24, overflow: "hidden", boxShadow: "var(--shadow-soft)" }}>
        <div className="grain" style={{ position: "relative", height: 96, background: "var(--gradient-srijau)", display: "grid", placeItems: "center" }}>
          <div style={{ width: 58, height: 58, borderRadius: 18, background: "rgba(255,254,250,.16)", border: "1.5px solid rgba(255,254,250,.5)", display: "grid", placeItems: "center" }}>
            <LucideReact.Sprout size={30} color="var(--ivory)" />
          </div>
        </div>
        <div className="px-5 pt-5 pb-5 text-center">
          <h2 className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.15 }}>{L("Selamat datang di EcoPulse", "Welcome to EcoPulse")}</h2>
          <p className="mt-2.5" style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--ink)", textWrap: "pretty" }}>
            {L("Sebagai pengguna Profesional, kamu yang pertama mengakses kapabilitas ini. Setiap laporan dan aksi yang tervalidasi masuk ke Raport-mu sebagai bukti kontribusi struktural.",
               "As a Pro user, you're the first to access this. Every validated report and action enters your Report as proof of structural contribution.")}
          </p>
          <p className="mt-2 text-[12px]" style={{ color: "var(--sage)", fontStyle: "italic", lineHeight: 1.5 }}>
            {L("Kami sedang dalam fase uji coba — masukanmu membentuk produk ini.", "We're in a pilot phase — your input shapes this.")}
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <button onClick={onStart} className="btn btn-gold w-full">{L("Mulai jelajah", "Start exploring")} <LucideReact.ArrowRight size={17} /></button>
            <button onClick={onLater} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>{L("Nanti saja", "Maybe later")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  SHARED — choice chip + flow success
// ════════════════════════════════════════════════════════════════════════
function EcoChip({ active, onClick, children, icon: Icon, tone }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 text-left" style={{
      padding: "11px 14px", borderRadius: 14, minHeight: 46,
      border: `1.5px solid ${active ? "var(--srijau-forest)" : "var(--mist)"}`,
      background: active ? "var(--srijau-forest)" : "var(--ivory)",
      color: active ? "var(--cream)" : "var(--ink)",
      fontSize: 14, fontWeight: 600, transition: "all .16s ease",
    }}>
      {Icon && <Icon size={17} color={active ? "var(--cream)" : (tone || "var(--srijau-forest)")} strokeWidth={1.9} />}
      <span style={{ lineHeight: 1.2 }}>{children}</span>
    </button>
  );
}

function EcoSuccess({ lang, kind, onToRaport, onAgain, onBackToHub }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const isReport = kind === "report";
  return (
    <div className="flex flex-col h-full" style={{ background: "var(--cream)" }}>
      <div className="flex-1 px-6 flex flex-col items-center justify-center text-center">
        <div className="anim-scale-in" style={{ width: 78, height: 78, borderRadius: 24, background: "var(--gradient-srijau)", display: "grid", placeItems: "center", boxShadow: "var(--shadow-glow-forest)" }}>
          <LucideReact.Check size={38} color="var(--ivory)" strokeWidth={3} />
        </div>
        <h2 className="font-display mt-6" style={{ fontSize: 25, color: "var(--forest)", lineHeight: 1.15, textWrap: "balance" }}>
          {isReport ? L("Laporanmu terkirim.", "Your report is in.") : L("Aksimu tercatat.", "Your action is logged.")}
        </h2>
        <p className="mt-2.5" style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--ink)", maxWidth: 280, textWrap: "pretty" }}>
          {isReport
            ? L("Menunggu validasi komunitas — biasanya dalam 48 jam. Sementara itu, kontribusi ini sudah tersimpan dan bisa kamu buka lagi untuk dilihat atau diperbarui.",
                "Awaiting community validation — usually within 48 hours. Meanwhile it's saved, and you can re-open it anytime to view or update.")
            : L("Tersimpan di EcoPulse-mu. Buka lagi kapan saja untuk dilihat atau diperbarui; bukti yang tervalidasi naik ke Raport-mu.",
                "Saved to your EcoPulse. Re-open it anytime to view or update; validated proof rises into your Report.")}
        </p>
        <div className="mt-5 flex items-center gap-2">
          <EcoVChip v="self" lang={lang} />
          <LucideReact.ArrowRight size={14} color="var(--sage)" />
          <EcoVChip v="partner" lang={lang} />
        </div>
      </div>
      <div className="px-5 pb-7 pt-2 flex flex-col gap-2.5" style={{ flexShrink: 0 }}>
        <button onClick={onBackToHub} className="btn btn-gold w-full">{L("Kembali ke EcoPulse", "Back to EcoPulse")} <LucideReact.ArrowRight size={17} /></button>
        <div className="flex items-center gap-2.5">
          <button onClick={onToRaport} className="btn btn-leaf" style={{ flex: 1 }}>{L("Lihat di Raport", "See in Report")}</button>
          <button onClick={onAgain} className="btn btn-ghost" style={{ flex: 1 }}>
            {isReport ? L("Laporkan lagi", "Report again") : L("Catat lagi", "Log again")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── flow shell (header with grains + back/close + home) ───────────────────
function EcoFlowShell({ title, lang, step, total, onBack, onClose, onHome, children, footer }) {
  return (
    <div className="flex flex-col h-full" style={{ background: "var(--cream)" }}>
      <div className="px-5 pt-5 pb-3 flex items-center justify-between" style={{ background: "var(--paper)" }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} style={{ color: "var(--forest)" }} className="p-1 -ml-1"><LucideReact.ArrowLeft size={20} /></button>
          <GrainProgress total={total} current={step} />
        </div>
        <div className="flex items-center gap-1.5">
          {onHome &&
            <button onClick={onHome} className="flex items-center gap-1.5" style={{ padding: "6px 11px", borderRadius: 999, minHeight: 34, border: "1px solid var(--mist)", background: "var(--ivory)", color: "var(--forest)", fontWeight: 600, fontSize: 12 }}>
              <LucideReact.Home size={13} /> {lang === "en" ? "Home" : "Beranda"}
            </button>}
          <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-1"><LucideReact.X size={20} /></button>
        </div>
      </div>
      <div className="px-5 pt-1 pb-1 text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-leaf)", fontWeight: 700, background: "var(--paper)" }}>
        {title} · {lang === "en" ? "Step" : "Langkah"} {step + 1}/{total}
      </div>
      <div key={step} className="flex-1 scroll-area anim-fade-up px-5 pt-5 pb-4">{children}</div>
      <div className="px-5 py-4" style={{ flexShrink: 0, borderTop: "1px solid var(--mist)", background: "var(--cream)" }}>{footer}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  N24 — REPORT AN ISSUE (3 steps)
// ════════════════════════════════════════════════════════════════════════
function EcoReportFlow({ lang, city, onClose, onDone, onHome, initial, onLog }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState(initial ? initial.photo : false);
  const [loc, setLoc] = useState((initial && initial.loc) || city || "Palembang");
  const [cat, setCat] = useState((initial && initial.cat) || null);
  const [sev, setSev] = useState((initial && initial.sev) || null);
  const [desc, setDesc] = useState((initial && initial.desc) || "");
  const [submitted, setSubmitted] = useState(false);

  function buildEntry() {
    const catObj = ECO.reportCategories.find((c) => c.key === cat) || { id: "Lainnya", en: "Other" };
    const sevObj = ECO.severity.find((s) => s.key === sev) || { id: "Sedang", en: "Moderate" };
    return {
      v: "self", kind: "report", date: ecoNowLabel(), loc, photo: true,
      cat: { id: catObj.id, en: catObj.en },
      sev: { id: sevObj.id, en: sevObj.en },
      detail: { id: desc || `${catObj.id} di ${loc}.`, en: desc || `${catObj.en} in ${loc}.` },
      t: { id: `${catObj.id} di ${loc}`, en: `${catObj.en} in ${loc}` },
    };
  }
  function submit() { if (onLog) onLog(buildEntry()); setSubmitted(true); }

  if (submitted) return <EcoSuccess lang={lang} kind="report" onToRaport={onDone} onBackToHub={onClose} onAgain={() => { setSubmitted(false); setStep(0); setPhoto(false); setCat(null); setSev(null); setDesc(""); }} />;

  const back = () => (step === 0 ? onClose() : setStep(step - 1));
  const canNext = step === 0 ? photo : step === 1 ? !!loc : (!!cat && !!sev);
  const next = () => (step < 2 ? setStep(step + 1) : submit());
  const lastBtn = step === 2 ? L("Kirim laporan", "Submit report") : L("Lanjut", "Continue");

  return (
    <EcoFlowShell
      title={L("Laporkan masalah", "Report an issue")} lang={lang} step={step} total={3} onBack={back} onClose={onClose} onHome={onHome}
      footer={
        <button onClick={canNext ? next : undefined} disabled={!canNext} className="btn btn-gold w-full" style={{ opacity: canNext ? 1 : 0.45 }}>
          {lastBtn} {step === 2 ? <LucideReact.Send size={16} /> : <LucideReact.ArrowRight size={17} />}
        </button>
      }
    >
      {step === 0 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{L("Foto masalahnya", "Photo the issue")}</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--sage)" }}>{L("Foto memperkuat validasi komunitas.", "A photo strengthens community validation.")}</p>
          <button onClick={() => setPhoto(true)} className="w-full mt-5" style={{
            height: 220, borderRadius: 20, border: `1.5px ${photo ? "solid var(--srijau-forest)" : "dashed var(--mist-light)"}`,
            background: photo ? "linear-gradient(160deg,#cfe0d4,#b7cdbb)" : "rgba(154,147,135,.06)",
            display: "grid", placeItems: "center", position: "relative", overflow: "hidden",
          }}>
            {photo ? (
              <>
                <svg viewBox="0 0 100 60" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .5 }}><path d="M0 46 L26 28 L44 40 L66 18 L100 44 V60 H0Z" fill="var(--srijau-forest)" /></svg>
                <div className="relative flex flex-col items-center" style={{ color: "var(--srijau-forest)" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 999, background: "var(--ivory)", display: "grid", placeItems: "center", boxShadow: "var(--shadow-card)" }}>
                    <LucideReact.Check size={24} strokeWidth={3} color="var(--srijau-forest)" />
                  </div>
                  <span className="text-[13px] mt-2 font-semibold">{L("Foto ditambahkan", "Photo added")}</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center" style={{ color: "var(--sage)" }}>
                <LucideReact.Camera size={40} strokeWidth={1.5} />
                <span className="text-[13px] mt-2 font-semibold">{L("Ketuk untuk menambahkan foto", "Tap to add a photo")}</span>
              </div>
            )}
          </button>
          {photo && (
            <button onClick={() => setPhoto(false)} className="mt-3 text-[12.5px] mx-auto block" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>{L("Ganti foto", "Replace photo")}</button>
          )}
          <div className="mt-3 flex items-center justify-center gap-3 text-[12px]" style={{ color: "var(--sage)" }}>
            <span className="flex items-center gap-1"><LucideReact.Camera size={13} /> {L("Ambil foto", "Take photo")}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><LucideReact.Upload size={13} /> {L("Upload foto", "Upload photo")}</span>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{L("Di mana lokasinya?", "Where is it?")}</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--sage)" }}>{L("Pilih kotamu dan tandai lokasi.", "Pick your city and mark the spot.")}</p>
          <button className="w-full mt-5 flex items-center gap-2.5" style={{ padding: "13px 16px", borderRadius: 14, border: "1.5px solid var(--srijau-forest)", background: "rgba(46,105,81,.06)", color: "var(--srijau-forest)", fontWeight: 600, fontSize: 14 }}>
            <LucideReact.Navigation size={17} /> {L("Gunakan lokasi saya", "Use my location")}
          </button>
          <div className="mt-4 text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Kota", "City")}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {ECO.cities.map((c) => (
              <button key={c} onClick={() => setLoc(c)} className="pill" style={{
                background: loc === c ? "var(--srijau-wine)" : "var(--ivory)", color: loc === c ? "var(--cream)" : "var(--forest)",
                borderColor: loc === c ? "var(--srijau-wine)" : "var(--mist)", minHeight: 38,
              }}>{c}</button>
            ))}
          </div>
          <input placeholder={L("Alamat / patokan (opsional)", "Address / landmark (optional)")} style={{ ...ecoField, marginTop: 16 }} />
          <div className="mt-4"><EcoMiniMap city={loc} lang={lang} pins={1} /></div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{L("Kategori & detail", "Category & detail")}</h2>
          <div className="mt-4 text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Jenis masalah", "Issue type")}</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {ECO.reportCategories.map((c) => (
              <EcoChip key={c.key} active={cat === c.key} onClick={() => setCat(c.key)} icon={LucideReact[c.icon]} tone={c.tone}>{trL(c, lang)}</EcoChip>
            ))}
          </div>
          <div className="mt-5 text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Tingkat keparahan", "Severity")}</div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {ECO.severity.map((s) => (
              <button key={s.key} onClick={() => setSev(s.key)} style={{
                padding: "11px 8px", borderRadius: 14, minHeight: 46, fontSize: 13.5, fontWeight: 700,
                border: `1.5px solid ${sev === s.key ? s.tone : "var(--mist)"}`,
                background: sev === s.key ? s.tone : "var(--ivory)", color: sev === s.key ? "var(--ivory)" : "var(--ink)",
                transition: "all .16s ease",
              }}>{trL(s, lang)}</button>
            ))}
          </div>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value.slice(0, 160))} rows={3}
            placeholder={L("Ceritakan singkat — 1–2 kalimat…", "Describe briefly — 1–2 sentences…")} style={{ ...ecoField, marginTop: 18, resize: "none" }} />
          <div className="text-right text-[11px] mt-1" style={{ color: "var(--sage)" }}>{desc.length}/160</div>
        </>
      )}
    </EcoFlowShell>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  N25 — LOG A GREEN ACTION (3 steps)
// ════════════════════════════════════════════════════════════════════════
function EcoActionFlow({ lang, city, onClose, onDone, onHome, initial, onLog }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState((initial && initial.cat) || null);
  const [note, setNote] = useState((initial && initial.desc) || "");
  const [photo, setPhoto] = useState(initial ? initial.photo : false);
  const [submitted, setSubmitted] = useState(false);
  const cityName = city || (initial && initial.loc) || "Palembang";

  function buildEntry() {
    const catObj = ECO.actionCategories.find((c) => c.key === cat) || { id: "Lainnya", en: "Other" };
    return {
      v: "self", kind: "action", date: ecoNowLabel(), loc: cityName, photo,
      cat: { id: catObj.id, en: catObj.en },
      detail: { id: note || `Aksi ${catObj.id.toLowerCase()} di ${cityName}.`, en: note || `${catObj.en} action in ${cityName}.` },
      t: { id: catObj.id, en: catObj.en },
    };
  }
  function submit() { if (onLog) onLog(buildEntry()); setSubmitted(true); }

  if (submitted) return <EcoSuccess lang={lang} kind="action" onToRaport={onDone} onBackToHub={onClose} onAgain={() => { setSubmitted(false); setStep(0); setCat(null); setNote(""); setPhoto(false); }} />;

  const back = () => (step === 0 ? onClose() : setStep(step - 1));
  const canNext = step === 0 ? !!cat : true; // detail & photo optional
  const next = () => (step < 2 ? setStep(step + 1) : submit());
  const lastBtn = step === 2 ? L("Catat aksi", "Log action") : L("Lanjut", "Continue");
  const catObj = ECO.actionCategories.find((c) => c.key === cat);

  // conditional detail fields per the spec
  const detailFields = {
    bank:      [L("Berat estimasi (kg)", "Estimated weight (kg)"), L("Jenis sampah", "Waste type")],
    energi:    [L("Kebiasaan yang diadopsi", "Habit adopted"), L("Estimasi penghematan", "Estimated saving")],
    komunitas: [L("Jumlah peserta", "Participants"), L("Lokasi aksi", "Action location")],
  };
  const fields = (cat && detailFields[cat]) || [L("Detail singkat aksimu", "Brief detail of your action")];

  return (
    <EcoFlowShell
      title={L("Catat aksi hijau", "Log a green action")} lang={lang} step={step} total={3} onBack={back} onClose={onClose} onHome={onHome}
      footer={
        <div className="flex items-center gap-3">
          {step === 2 && <button onClick={() => setSubmitted(true)} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>{L("Lewati foto", "Skip photo")}</button>}
          <button onClick={canNext ? next : undefined} disabled={!canNext} className="btn btn-gold flex-1" style={{ opacity: canNext ? 1 : 0.45 }}>
            {lastBtn} {step === 2 ? <LucideReact.Check size={16} strokeWidth={3} /> : <LucideReact.ArrowRight size={17} />}
          </button>
        </div>
      }
    >
      {step === 0 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{L("Aksi apa yang kamu lakukan?", "What did you do?")}</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--sage)" }}>{L("Pilih satu — yang sudah benar-benar kamu jalankan.", "Pick one you've actually done.")}</p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {ECO.actionCategories.map((c) => {
              const Icon = LucideReact[c.icon];
              const active = cat === c.key;
              return (
                <button key={c.key} onClick={() => setCat(c.key)} className="flex flex-col items-start gap-2" style={{
                  padding: "14px", borderRadius: 16, minHeight: 86,
                  border: `1.5px solid ${active ? "var(--srijau-forest)" : "var(--mist)"}`,
                  background: active ? "rgba(46,105,81,.08)" : "var(--ivory)", transition: "all .16s ease",
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 11, display: "grid", placeItems: "center", background: active ? "var(--srijau-forest)" : "rgba(46,105,81,.10)" }}>
                    <Icon size={19} color={active ? "var(--cream)" : "var(--srijau-forest)"} strokeWidth={1.8} />
                  </div>
                  <span className="text-[13px]" style={{ color: "var(--forest)", fontWeight: 600, lineHeight: 1.2 }}>{trL(c, lang)}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{trL(catObj, lang)}</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--sage)" }}>{L("Tambahkan sedikit detail.", "Add a little detail.")}</p>
          <div className="mt-5 flex flex-col gap-2.5">
            {fields.map((f, i) => <input key={i} placeholder={f} style={ecoField} />)}
            <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value.slice(0, 160))} placeholder={L("Catatan / hasil terukur (mis. 35 kg terpilah, 18 orang)", "Note / measurable result (e.g. 35 kg sorted, 18 people)")} style={{ ...ecoField, resize: "none" }} />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="font-display" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>{L("Foto bukti", "Proof photo")}</h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--sage)" }}>{L("Opsional — tapi sangat membantu validasi komunitas.", "Optional — but it really helps validation.")}</p>
          <button onClick={() => setPhoto(true)} className="w-full mt-5" style={{
            height: 200, borderRadius: 20, border: `1.5px ${photo ? "solid var(--srijau-forest)" : "dashed var(--mist-light)"}`,
            background: photo ? "linear-gradient(160deg,#cfe0d4,#b7cdbb)" : "rgba(154,147,135,.06)",
            display: "grid", placeItems: "center", position: "relative", overflow: "hidden",
          }}>
            {photo ? (
              <div className="flex flex-col items-center" style={{ color: "var(--srijau-forest)" }}>
                <div style={{ width: 46, height: 46, borderRadius: 999, background: "var(--ivory)", display: "grid", placeItems: "center", boxShadow: "var(--shadow-card)" }}>
                  <LucideReact.Check size={23} strokeWidth={3} color="var(--srijau-forest)" />
                </div>
                <span className="text-[13px] mt-2 font-semibold">{L("Bukti ditambahkan", "Proof added")}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center" style={{ color: "var(--sage)" }}>
                <LucideReact.ImagePlus size={38} strokeWidth={1.5} />
                <span className="text-[13px] mt-2 font-semibold">{L("Ketuk untuk menambahkan bukti", "Tap to add proof")}</span>
              </div>
            )}
          </button>
        </>
      )}
    </EcoFlowShell>
  );
}

const ecoField = { width: "100%", borderRadius: 12, border: "1px solid var(--mist)", background: "var(--ivory)", padding: "12px 13px", fontSize: 14.5, color: "var(--ink)", fontFamily: "var(--font-body)", outline: "none" };

// ── helper: resolve a contribution back to flow keys for editing ──────────
function ecoEntryToInitial(entry) {
  const cats = entry.kind === "report" ? ECO.reportCategories : ECO.actionCategories;
  const catMatch = cats.find((c) => c.id === (entry.cat && entry.cat.id));
  const sevMatch = entry.sev ? ECO.severity.find((s) => s.id === entry.sev.id) : null;
  return {
    photo: true,
    loc: entry.loc || "Palembang",
    cat: catMatch ? catMatch.key : null,
    sev: sevMatch ? sevMatch.key : null,
    desc: (entry.detail && entry.detail.id) || "",
  };
}

// ── EcoEntrySheet — view a logged contribution, re-open to edit / refill ──
function EcoEntrySheet({ entry, lang, onClose, onEdit, onOpenRaport }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const isReport = entry.kind === "report";
  const Icon = isReport ? LucideReact.AlertCircle : LucideReact.Sprout;
  const tone = isReport ? "var(--clay)" : "var(--srijau-leaf)";
  const rows = [
    { label: L("Kategori", "Category"), value: trL(entry.cat, lang) },
    { label: L("Lokasi", "Location"), value: entry.loc },
    entry.sev ? { label: L("Keparahan", "Severity"), value: trL(entry.sev, lang) } : null,
    { label: L("Tanggal", "Date"), value: trL(entry.date, lang) },
  ].filter(Boolean);

  return (
    <div className="absolute inset-0 z-60 flex items-end" style={{ background: "rgba(26,22,18,.45)" }} onClick={onClose}>
      <div className="anim-fade-up w-full" onClick={(e) => e.stopPropagation()} style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow: "0 -10px 40px rgba(26,22,18,.22)", maxHeight: "88%", overflowY: "auto",
        padding: "10px 20px calc(22px + env(safe-area-inset-bottom))",
      }}>
        <div style={{ width: 40, height: 5, borderRadius: 999, background: "var(--mist-light)", margin: "0 auto 14px" }} />
        <div className="flex items-start gap-3">
          <div style={{ width: 46, height: 46, borderRadius: 13, flexShrink: 0, background: `color-mix(in srgb, ${tone} 12%, transparent)`, display: "grid", placeItems: "center" }}>
            <Icon size={23} color={tone} strokeWidth={1.9} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>
              {isReport ? L("Laporan masalah", "Issue report") : L("Aksi hijau", "Green action")}
            </div>
            <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.2 }}>{trL(entry.t, lang)}</div>
          </div>
          <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-0.5"><LucideReact.X size={20} /></button>
        </div>

        <div className="mt-3"><EcoVChip v={entry.v} lang={lang} /></div>

        {/* photo placeholder */}
        <div className="mt-3" style={{ height: 130, borderRadius: 16, overflow: "hidden", background: "linear-gradient(160deg,#cfe0d4,#b7cdbb)", position: "relative" }}>
          <svg viewBox="0 0 100 40" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .5 }}><path d="M0 30 L26 16 L44 26 L66 8 L100 28 V40 H0Z" fill="var(--srijau-forest)" /></svg>
          <span className="pill" style={{ position: "absolute", left: 10, bottom: 10, background: "rgba(255,254,250,.92)", borderColor: "transparent", fontSize: 11 }}>
            <LucideReact.Camera size={12} color="var(--srijau-forest)" /> {L("Foto bukti", "Proof photo")}
          </span>
        </div>

        {/* detail */}
        <p className="mt-3" style={{ fontSize: 13.5, lineHeight: 1.5, color: "var(--ink)", textWrap: "pretty" }}>{trL(entry.detail, lang)}</p>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {rows.map((r, i) => (
            <div key={i} style={{ borderRadius: 12, border: "1px solid var(--mist)", background: "var(--ivory)", padding: "9px 11px" }}>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{r.label}</div>
              <div className="text-[13px] mt-0.5" style={{ color: "var(--forest)", fontWeight: 600 }}>{r.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button onClick={onEdit} className="btn btn-gold w-full">
            <LucideReact.Pencil size={16} /> {L("Perbarui data", "Update details")}
          </button>
          <button onClick={onOpenRaport} className="btn btn-leaf w-full">{L("Lihat di Raport-ku", "See in my Report")} <LucideReact.ArrowRight size={15} /></button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  N23 — ECOPULSE HUB  (Profesional only) — manages its own sub-flows
// ════════════════════════════════════════════════════════════════════════
function EcoHub({ profile, lang, onClose, onOpenRaport, onHome, showWelcome, onDismissWelcome, initialView, items, onUpsert }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const [view, setView] = useState(initialView || "hub"); // hub | report | action
  const [entry, setEntry] = useState(null);       // contribution detail sheet
  const [editTarget, setEditTarget] = useState(null); // item being edited (null = new)
  const city = profile.city || "Palembang";
  const scrollRef = useRef(null);
  const list = items || ECO.contributions;

  const closeFlow = () => { setEditTarget(null); setView("hub"); };
  const logEntry = (e) => { if (onUpsert) onUpsert(editTarget ? { ...e, id: editTarget.id } : { ...e, id: ecoGenId() }); };

  if (view === "report") return <EcoReportFlow lang={lang} city={city} onClose={closeFlow} onDone={onOpenRaport} onHome={onHome} initial={editTarget ? ecoEntryToInitial(editTarget) : null} onLog={logEntry} />;
  if (view === "action") return <EcoActionFlow lang={lang} city={city} onClose={closeFlow} onDone={onOpenRaport} onHome={onHome} initial={editTarget ? ecoEntryToInitial(editTarget) : null} onLog={logEntry} />;

  const reports = list.filter((i) => i.kind === "report");
  const actions = list.filter((i) => i.kind === "action");
  const reportsV = reports.filter((i) => i.v !== "self").length;
  const actionsV = actions.filter((i) => i.v !== "self").length;

  const steps = [
    { icon: "FilePlus2", t: L("Laporkan / catat aksi", "Report / log an action") },
    { icon: "Users",     t: L("Validasi komunitas dalam 48 jam", "Community validation in 48h") },
    { icon: "Award",     t: L("Masuk Raport sebagai bukti terverifikasi", "Into your Report as verified proof") },
  ];

  return (
    <div ref={scrollRef} className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
      {/* header */}
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3" style={{ background: "rgba(251,248,240,.92)", backdropFilter: "blur(14px) saturate(140%)", borderBottom: "1px solid var(--mist)" }}>
        <button onClick={onClose} className="p-1.5 -ml-1.5 rounded-full" style={{ color: "var(--forest)" }}><LucideReact.ArrowLeft size={20} /></button>
        <div className="font-display" style={{ fontSize: 17, color: "var(--forest)" }}>EcoPulse</div>
        {onHome ? (
          <button onClick={onHome} className="flex items-center gap-1.5" style={{ padding: "7px 12px", borderRadius: 999, minHeight: 36, border: "1px solid var(--mist)", background: "var(--ivory)", color: "var(--forest)", fontWeight: 600, fontSize: 12.5 }}>
            <LucideReact.Home size={14} /> {L("Beranda", "Home")}
          </button>
        ) : <div style={{ width: 28 }} />}
      </div>

      {/* hero */}
      <section className="relative overflow-hidden px-5 pt-6 pb-7">
        <div className="blob" style={{ width: 260, height: 220, top: -70, right: -70, background: "radial-gradient(circle at 50% 50%, rgba(46,105,81,.26), transparent 70%)" }} />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--srijau-leaf)" }}>
            <LucideReact.Sparkles size={12} /> {L("Eksklusif tier Profesional", "Exclusive · Pro tier")}
          </span>
          <h1 className="font-display mt-2.5" style={{ fontSize: 32, color: "var(--forest)", lineHeight: 1.05, letterSpacing: "-.02em" }}>
            {L("Daerahmu,", "Your region,")}<br /><em style={{ color: "var(--srijau-wine)" }}>{L("dampakmu.", "your impact.")}</em>
          </h1>
          <p className="mt-3 text-sm" style={{ color: "var(--ink)", lineHeight: 1.5, maxWidth: 320 }}>
            {L("Laporkan masalah lingkungan, catat aksimu, masukkan kontribusi daerah ke Raport-mu.",
               "Report environmental issues, log your actions, bring regional contribution into your Report.")}
          </p>
        </div>
        {/* stat strip — live */}
        <div className="relative mt-5 grid grid-cols-3 gap-2.5">
          {[
            { n: reports.length, l: L("Laporan terkirim", "Reports sent"), sub: `${reportsV} 🟢` },
            { n: actions.length, l: L("Aksi tercatat", "Actions logged"), sub: `${actionsV} 🟢` },
            { n: list.length, l: L("Masuk Raport", "In Report"), sub: `${reportsV + actionsV} 🟢 · ${list.length - reportsV - actionsV} 🟡` },
          ].map((s, i) => (
            <div key={i} className="card" style={{ padding: "12px 10px" }}>
              <div className="font-display" style={{ fontSize: 26, color: "var(--srijau-wine)", lineHeight: 1 }}>{s.n}</div>
              <div className="text-[10.5px] mt-1" style={{ color: "var(--forest)", fontWeight: 600, lineHeight: 1.2 }}>{s.l}</div>
              <div className="text-[11px] mt-1" style={{ color: "var(--sage)" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* two action cards */}
      <section className="px-5 flex flex-col gap-3">
        {/* A — report (single gold on the page) */}
        <div className="card p-4" style={{ borderColor: "rgba(123,45,63,.22)" }}>
          <div className="flex items-start gap-3">
            <div style={{ width: 44, height: 44, borderRadius: 13, flexShrink: 0, background: "rgba(123,45,63,.09)", display: "grid", placeItems: "center" }}>
              <LucideReact.AlertCircle size={22} color="var(--clay)" strokeWidth={1.9} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.2 }}>{L("Laporkan masalah lingkungan", "Report an environmental issue")}</div>
              <p className="text-[12.5px] mt-1" style={{ color: "var(--sage)", lineHeight: 1.45 }}>
                {L("Sampah, drainase, pohon tumbang, polusi — laporkan dengan foto dan lokasi. Validasi komunitas memperkuat portofolio dampakmu.",
                   "Waste, drainage, fallen trees, pollution — report with photo and location. Validation strengthens your impact portfolio.")}
              </p>
            </div>
          </div>
          <button onClick={() => { setEditTarget(null); setView("report"); }} className="btn btn-gold w-full mt-3.5">{L("Laporkan masalah", "Report an issue")} <LucideReact.ArrowRight size={16} /></button>
        </div>

        {/* B — log action (leaf-solid, not gold) */}
        <div className="card p-4" style={{ borderColor: "rgba(46,105,81,.22)" }}>
          <div className="flex items-start gap-3">
            <div style={{ width: 44, height: 44, borderRadius: 13, flexShrink: 0, background: "rgba(46,105,81,.10)", display: "grid", placeItems: "center" }}>
              <LucideReact.Sprout size={22} color="var(--srijau-leaf)" strokeWidth={1.9} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.2 }}>{L("Catat aksi hijau yang kamu lakukan", "Log a green action you've taken")}</div>
              <p className="text-[12.5px] mt-1" style={{ color: "var(--sage)", lineHeight: 1.45 }}>
                {L("Pilah sampah, hemat energi, kompos, walk-to-work — setiap aksi terverifikasi naik ke Raport-mu sebagai bukti dampak nyata.",
                   "Sort waste, save energy, compost, walk-to-work — every verified action rises into your Report as real proof.")}
              </p>
            </div>
          </div>
          <button onClick={() => { setEditTarget(null); setView("action"); }} className="btn w-full mt-3.5" style={{ background: "var(--srijau-forest)", color: "var(--ivory)", border: "none" }}>
            {L("Catat aksi", "Log action")} <LucideReact.ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* region */}
      <section className="px-5 mt-7">
        <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Daerah kamu", "Your region")}</div>
        <EcoMiniMap city={city} lang={lang} />
        <div className="text-[12.5px] mt-2.5 flex items-center gap-1.5" style={{ color: "var(--sage)" }}>
          <LucideReact.MapPin size={13} color="var(--clay)" /> {L(`${reports.length} laporan kamu di ${city}.`, `${reports.length} of your reports in ${city}.`)}
        </div>
        {/* measurable impact — the evidence layer */}
        <div className="grid grid-cols-3 gap-2.5 mt-3">
          {[
            { n: `${ECO.stats.wasteKg}kg`, l: L("Sampah terkelola", "Waste handled"), icon: "Recycle" },
            { n: ECO.stats.peopleReached, l: L("Orang terjangkau", "People reached"), icon: "Users" },
            { n: ECO.stats.partners, l: L("Mitra terlibat", "Partners"), icon: "Handshake" },
          ].map((m, i) => {
            const Icon = LucideReact[m.icon];
            return (
              <div key={i} className="card" style={{ padding: "11px 10px" }}>
                <Icon size={15} color="var(--srijau-forest)" strokeWidth={1.9} />
                <div className="font-display mt-1.5" style={{ fontSize: 19, color: "var(--forest)", lineHeight: 1 }}>{m.n}</div>
                <div className="text-[10.5px] mt-0.5" style={{ color: "var(--sage)", fontWeight: 600, lineHeight: 1.2 }}>{m.l}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* contributions already in Raport */}
      <section className="px-5 mt-7">
        <div className="flex items-baseline justify-between mb-2.5">
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Kontribusimu", "Your contributions")}</div>
          <span className="text-[11px]" style={{ color: "var(--sage)" }}>{L("ketuk untuk lihat / edit", "tap to view / edit")}</span>
        </div>
        <div className="flex flex-col gap-2.5">
          {list.map((c, i) => {
            const Icon = c.kind === "report" ? LucideReact.AlertCircle : LucideReact.Sprout;
            const tone = c.kind === "report" ? "var(--clay)" : "var(--srijau-leaf)";
            return (
              <button key={c.id || i} onClick={() => setEntry(c)} className="card text-left w-full p-3.5 flex items-center gap-3">
                <div style={{ width: 38, height: 38, borderRadius: 11, flexShrink: 0, background: `color-mix(in srgb, ${tone} 12%, transparent)`, display: "grid", placeItems: "center" }}>
                  <Icon size={18} color={tone} strokeWidth={1.9} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="text-[13.5px]" style={{ color: "var(--ink)", fontWeight: 600, lineHeight: 1.3 }}>{trL(c.t, lang)}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: "var(--sage)" }}>{trL(c.date, lang)}</div>
                </div>
                <EcoVChip v={c.v} lang={lang} compact />
                <LucideReact.ChevronRight size={16} color="var(--sage)" style={{ flexShrink: 0 }} />
              </button>
            );
          })}
        </div>
        <button onClick={onOpenRaport} className="btn btn-leaf w-full mt-3" style={{ fontSize: 13.5 }}>{L("Lihat di Raport-ku", "See in my Report")} <LucideReact.ArrowRight size={15} /></button>
      </section>

      {/* how it works */}
      <section className="px-5 mt-8 pb-10">
        <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Bagaimana ini bekerja", "How it works")}</div>
        <div className="card p-1.5" style={{ background: "linear-gradient(180deg, rgba(46,105,81,.06) 0%, var(--ivory) 70%)" }}>
          {steps.map((s, i) => {
            const Icon = LucideReact[s.icon];
            return (
              <div key={i} className="flex items-center gap-3 p-3" style={{ borderBottom: i < steps.length - 1 ? "1px dashed var(--mist)" : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, flexShrink: 0, background: "var(--gradient-srijau)", display: "grid", placeItems: "center", color: "var(--ivory)" }}>
                  <Icon size={19} strokeWidth={1.9} />
                </div>
                <div className="flex items-center gap-2" style={{ flex: 1 }}>
                  <span className="font-display" style={{ fontSize: 13, color: "var(--gold)", width: 16 }}>{i + 1}</span>
                  <span className="text-[13.5px]" style={{ color: "var(--forest)", fontWeight: 600, lineHeight: 1.3 }}>{s.t}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {showWelcome && <EcoWelcomeModal lang={lang} onStart={onDismissWelcome} onLater={onDismissWelcome} />}

      {entry && (
        <EcoEntrySheet
          entry={entry} lang={lang}
          onClose={() => setEntry(null)}
          onEdit={() => { const v = entry.kind === "report" ? "report" : "action"; setEditTarget(entry); setEntry(null); setView(v); }}
          onOpenRaport={onOpenRaport}
        />
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  DAMPAK DAERAH — section injected into the Raport (Profesional only)
// ════════════════════════════════════════════════════════════════════════
function DampakDaerahSection({ profile, lang, onOpenEco, items }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const city = profile.city || "Palembang";
  const list = items || ECO.contributions;
  const reports = list.filter((i) => i.kind === "report");
  const actions = list.filter((i) => i.kind === "action");
  const tiles = [
    { n: reports.length, vn: reports.filter((i) => i.v !== "self").length, l: L("Laporan masalah", "Issue reports"), icon: "AlertCircle", tone: "var(--clay)" },
    { n: actions.length, vn: actions.filter((i) => i.v !== "self").length, l: L("Aksi hijau", "Green actions"), icon: "Sprout", tone: "var(--srijau-leaf)" },
  ];
  return (
    <section className="px-5 pt-7">
      <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>
        <span className="inline-flex items-center gap-1.5"><LucideReact.Sprout size={13} color="var(--srijau-leaf)" /> EcoPulse · {L("Dampak Daerah", "Regional Impact")}</span>
      </div>
      <div className="card p-4" style={{ borderLeft: "3px solid var(--srijau-leaf)" }}>
        <div className="font-display" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.2 }}>
          {L("Dampakmu di", "Your impact in")} <span className="serif-accent" style={{ color: "var(--srijau-wine)" }}>{city}</span>
        </div>
        <p className="text-[12.5px] mt-1" style={{ color: "var(--sage)", lineHeight: 1.45 }}>
          {L("Kontribusi struktural kamu untuk daerahmu — bagian dari portofolio dampakmu.", "Your structural contribution to your region — part of your impact portfolio.")}
        </p>

        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          {tiles.map((tl, i) => {
            const Icon = LucideReact[tl.icon];
            return (
              <div key={i} style={{ borderRadius: 14, border: "1px solid var(--mist)", background: "var(--cream)", padding: "12px 13px" }}>
                <Icon size={16} color={tl.tone} strokeWidth={1.9} />
                <div className="font-display mt-1.5" style={{ fontSize: 24, color: "var(--forest)", lineHeight: 1 }}>{tl.n}</div>
                <div className="text-[11.5px] mt-0.5" style={{ color: "var(--ink)", fontWeight: 600 }}>{tl.l}</div>
                <div className="text-[11px] mt-1 flex items-center gap-1" style={{ color: "var(--srijau-forest)", fontWeight: 600 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--srijau-forest)" }} /> {tl.vn} {L("tervalidasi", "validated")}
                </div>
              </div>
            );
          })}
        </div>

        {/* measurable impact summary */}
        <div className="mt-2.5 flex items-center justify-around" style={{ borderRadius: 12, background: "rgba(46,105,81,.06)", padding: "9px 6px" }}>
          {[
            { n: `${ECO.stats.wasteKg}kg`, l: L("sampah", "waste") },
            { n: ECO.stats.peopleReached, l: L("terjangkau", "reached") },
            { n: ECO.stats.partners, l: L("mitra", "partners") },
          ].map((m, i) => (
            <div key={i} className="text-center">
              <span className="font-display" style={{ fontSize: 15, color: "var(--srijau-forest)" }}>{m.n}</span>
              <span className="text-[11px] ml-1" style={{ color: "var(--sage)" }}>{m.l}</span>
            </div>
          ))}
        </div>

        {/* timeline */}
        <div className="mt-4 pt-3.5 flex flex-col gap-1" style={{ borderTop: "1px dashed var(--mist-light)" }}>
          {list.slice(0, 5).map((c, i) => (
            <button key={c.id || i} onClick={onOpenEco} className="flex items-start gap-2.5 text-left w-full" style={{ padding: "7px 6px", borderRadius: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, marginTop: 5, flexShrink: 0, background: ECO_VERIF[c.v].dot }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.35 }}>
                  <b style={{ color: "var(--srijau-wine)" }}>{trL(c.date, lang)}</b> — {trL(c.t, lang)}
                </div>
                <div className="mt-1"><EcoVChip v={c.v} lang={lang} compact /></div>
              </div>
              <LucideReact.ChevronRight size={15} color="var(--sage)" style={{ flexShrink: 0, marginTop: 2 }} />
            </button>
          ))}
        </div>

        <button onClick={onOpenEco} className="btn btn-leaf w-full mt-4" style={{ fontSize: 13.5 }}>
          {L("Buka EcoPulse", "Open EcoPulse")} <LucideReact.ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}

// Compact verified-only block for the PUBLIC share preview (🟡 hidden).
function DampakDaerahPublic({ profile, lang, items }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const city = profile.city || "Palembang";
  const verified = (items || ECO.contributions).filter((c) => c.v !== "self");
  return (
    <div className="mt-3 pt-3" style={{ borderTop: "1px dashed var(--mist-light)" }}>
      <div className="text-[10px] uppercase tracking-wider flex items-center gap-1.5" style={{ color: "var(--srijau-leaf)", fontWeight: 700 }}>
        <LucideReact.Sprout size={12} /> {L("Dampak Daerah", "Regional Impact")} · {city}
      </div>
      <div className="serif-accent mt-1" style={{ fontSize: 13.5, color: "var(--forest)", lineHeight: 1.35 }}>
        {L("Selain pencapaian karier, kontributor aktif di daerahnya.", "Beyond career milestones — an active contributor in her region.")}
      </div>
      <div className="text-[11.5px] mt-1.5" style={{ color: "var(--sage)" }}>
        {verified.length} {L("kontribusi terverifikasi tampil · yang diisi sendiri disembunyikan", "verified contributions shown · self-reported hidden")}
      </div>
    </div>
  );
}

Object.assign(window, {
  ECO, ECO_VERIF, EcoVChip, EcoMiniMap, ecoEntryToInitial, ecoGenId, ecoNowLabel, ecoSeed,
  EcoLandingStrip, EcoLearnMoreModal, EcoBerandaStrip, EcoWelcomeModal,
  EcoReportFlow, EcoActionFlow, EcoHub, EcoEntrySheet,
  DampakDaerahSection, DampakDaerahPublic,
});
