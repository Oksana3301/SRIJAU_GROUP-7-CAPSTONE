// mentor_raport.jsx — Growth-loop features for Srijau.
//   N20 RaportScreen (+ RaportStrip for the Journey tab)
//   N21 MentorNetworkScreen (Expert Share · Mentor Kursus · Cari Mentor · Daftar)
//   N22 MentorApplyScreen (5-step application)
//   <MentorCard> shared component
// All mock data lives here. Bilingual chrome via useLang + a local L().

// ============================================================
//  DATA
// ============================================================
const RAPORT_LEVELS = [
  { key: "pemula",       emoji: "🌱", name: { id: "Pemula",       en: "Beginner" },     color: "var(--srijau-leaf)" },
  { key: "apprentice",   emoji: "🌿", name: { id: "Apprentice",   en: "Apprentice" },   color: "var(--srijau-forest)" },
  { key: "practitioner", emoji: "🌳", name: { id: "Practitioner", en: "Practitioner" }, color: "var(--gold)" },
  { key: "expert",       emoji: "🦋", name: { id: "Expert",       en: "Expert" },        color: "var(--srijau-wine)" },
];

// verification labels — reuse the 🟡🟢🔵 honesty system
const VERIF = {
  self:    { emoji: "🟡", dot: "var(--gold)",          label: { id: "Diisi sendiri",        en: "Self-reported" } },
  partner: { emoji: "🟢", dot: "var(--srijau-forest)", label: { id: "Terverifikasi mitra",  en: "Partner-verified" } },
  audit:   { emoji: "🔵", dot: "#2A6FDB",              label: { id: "Audit pihak ketiga",   en: "Third-party audited" } },
};

const CERT_PARTNERS = {
  nasional:      ["GreenSkills Academy", "ESDM Akademi", "BNSP", "BKSDM", "IESR Academy"],
  internasional: ["IRENA Academy", "Coursera Green Skills", "LinkedIn Learning", "GGGI", "UN CC:Learn"],
};

// Raport state per demo persona, keyed by tierId. levelIndex maps to RAPORT_LEVELS.
const RAPORT_DATA = {
  gratis: {
    levelIndex: 0, pct: 18, field: { id: "Energi Surya", en: "Solar Energy" }, hours: 0,
    checklist: [
      { s: "done", t: { id: "Punya Jalur Karierku", en: "Has a Jalur Karierku" } },
      { s: "todo", t: { id: "1 kursus selesai", en: "1 course completed" } },
      { s: "todo", t: { id: "Sertifikat tier dasar", en: "Basic-tier certificate" } },
      { s: "todo", t: { id: "10 jam belajar", en: "10 learning hours" } },
    ],
    certs: [],
    status: { now: { id: "Baru mulai menjelajah jalur surya", en: "Just starting to explore the solar path" }, verified: false, prev: [] },
    mentors: [],
  },
  pemula: {
    levelIndex: 1, pct: 55, field: { id: "ESG & Keberlanjutan", en: "ESG & Sustainability" }, hours: 22,
    checklist: [
      { s: "done",  t: { id: "1 kursus selesai", en: "1 course completed" } },
      { s: "done",  t: { id: "Sertifikat tier dasar", en: "Basic-tier certificate" } },
      { s: "doing", t: { id: "22/50 jam belajar", en: "22/50 learning hours" } },
      { s: "todo",  t: { id: "2 sertifikat menengah", en: "2 intermediate certificates" } },
      { s: "todo",  t: { id: "1 outcome terverifikasi", en: "1 verified outcome" } },
    ],
    certs: [
      { name: "ESG Reporting Dasar", org: "GreenSkills Academy", date: "Apr 2026", v: "partner" },
    ],
    status: { now: { id: "Sedang mendalami ESG Reporting", en: "Deepening ESG Reporting" }, verified: false, prev: [{ id: "Admin · 2 thn", en: "Admin · 2 yrs" }] },
    mentors: [{ name: "Mbak Kirana", role: { id: "Mentor kursus ESG", en: "ESG course mentor" } }],
  },
  akselerasi: {
    levelIndex: 2, pct: 48, field: { id: "Energi Surya · O&M", en: "Solar Energy · O&M" }, hours: 67,
    checklist: [
      { s: "done",  t: { id: "2+ sertifikat menengah", en: "2+ intermediate certificates" } },
      { s: "done",  t: { id: "50 jam belajar", en: "50 learning hours" } },
      { s: "doing", t: { id: "1/2 outcome terverifikasi", en: "1/2 verified outcomes" } },
      { s: "todo",  t: { id: "Sertifikat senior internasional", en: "Senior international certificate" } },
      { s: "todo",  t: { id: "100 jam belajar", en: "100 learning hours" } },
    ],
    certs: [
      { name: "Solar PV Design", org: "IRENA Academy", date: "Feb 2026", v: "partner" },
      { name: "O&M Fundamentals", org: "GreenSkills Academy", date: "Mar 2026", v: "partner" },
      { name: "K3 Listrik", org: "BNSP", date: "Mar 2026", v: "partner" },
    ],
    status: { now: { id: "Sedang melamar Junior Solar O&M Coordinator", en: "Applying for Junior Solar O&M Coordinator" }, verified: false, prev: [{ id: "Operator pabrik · 4 thn", en: "Plant operator · 4 yrs" }] },
    mentors: [
      { name: "Bu Anindya", role: { id: "Mentor pilihan sendiri", en: "Self-chosen mentor" } },
      { name: "Pak Bayu", role: { id: "Expert Share", en: "Expert Share" } },
    ],
  },
  profesional: {
    levelIndex: 3, pct: 100, field: { id: "Green Finance", en: "Green Finance" }, hours: 128,
    checklist: [
      { s: "done", t: { id: "Sertifikat senior internasional", en: "Senior international certificate" } },
      { s: "done", t: { id: "2+ outcome terverifikasi", en: "2+ verified outcomes" } },
      { s: "done", t: { id: "100 jam belajar", en: "100 learning hours" } },
      { s: "done", t: { id: "Mentori 1+ perempuan lain", en: "Mentored 1+ other women" } },
    ],
    certs: [
      { name: "Green Finance Professional", org: "GGGI", date: "Jan 2026", v: "audit" },
      { name: "Climate Risk Analysis", org: "Coursera Green Skills", date: "Des 2025", v: "partner" },
      { name: "TCFD Reporting", org: "IESR Academy", date: "Nov 2025", v: "partner" },
      { name: "Sustainability Reporting", org: "LinkedIn Learning", date: "Okt 2025", v: "partner" },
    ],
    status: { now: { id: "Diterima · Green Finance Analyst (Remote)", en: "Hired · Green Finance Analyst (Remote)" }, verified: true, org: "BankLestari", prev: [{ id: "OJK · 6 thn", en: "OJK · 6 yrs" }] },
    mentors: [{ name: "Bu Maharani", role: { id: "Mentor pilihan sendiri", en: "Self-chosen mentor" } }],
  },
};

// Full mentor profiles for <MentorCard>. minLevel = Raport level needed to book.
const MENTOR_PROFILES = [
  {
    id: "anindya", name: "Bu Anindya Pratiwi", role: { id: "Solar Project Lead", en: "Solar Project Lead" }, years: 12,
    city: "Bandung", avail: "available", work: "SuryaNusantara · ex-Xurya", edu: "ITB Teknik Lingkungan",
    skills: ["Solar", "O&M", "PV Design"], rating: 4.9, sessions: 87, field: "surya", gender: "f", minLevel: 0,
    initials: "AP", tone: "var(--gold)",
    why: { id: "Mentor untukmu yang ingin masuk industri solar dari nol — saya juga mulai dari nol, 10 tahun lalu.", en: "A mentor for you who wants to enter solar from zero — I started from zero too, 10 years ago." },
  },
  {
    id: "kirana", name: "Mbak Kirana Mahendra", role: { id: "Senior ESG Analyst", en: "Senior ESG Analyst" }, years: 8,
    city: "Jakarta", avail: "busy", work: "BankLestari · ex-Big4 Sustainability", edu: "UI Manajemen + CSE Singapore",
    skills: ["ESG", "Sustainability Reporting", "TCFD"], rating: 4.8, sessions: 124, field: "esg", gender: "f", minLevel: 1,
    initials: "KM", tone: "var(--srijau-forest)",
    why: { id: "Saya bantu kamu pindah ke ESG tanpa harus jadi sarjana ekonomi dulu.", en: "I help you move into ESG without needing an economics degree first." },
  },
  {
    id: "maharani", name: "Bu Maharani Soemarsono", role: { id: "Green Finance Lead", en: "Green Finance Lead" }, years: 15,
    city: "Jakarta", avail: "available", work: "BankLestari · ex-OJK", edu: "Returner · ibu 2 anak",
    skills: ["Green Finance", "Climate Risk", "Returner"], rating: 5.0, sessions: 43, field: "finance", gender: "f", minLevel: 2,
    initials: "MS", tone: "var(--srijau-wine)",
    why: { id: "Saya tahu rasanya kembali setelah jeda. Saya bantu kamu pulang ke karier yang lebih baik.", en: "I know what returning after a break feels like. I help you come home to a better career." },
  },
  {
    id: "bayu", name: "Pak Bayu Nugroho", role: { id: "Solar O&M Regional", en: "Solar O&M Regional" }, years: 10,
    city: "Palembang", avail: "leave", work: "PT Solar Sumatra · ex-tambang batu bara", edu: "Politeknik Negeri Sriwijaya",
    skills: ["O&M Solar", "Just Transition", "Daerah"], rating: 4.7, sessions: 61, field: "transisi", gender: "m", minLevel: 0,
    initials: "BN", tone: "var(--clay)",
    why: { id: "Saya pindah dari batu bara ke surya. Saya temani perempuan di daerah transisi melakukan hal yang sama.", en: "I moved from coal to solar. I walk women in transition regions through the same." },
  },
];

const EXPERT_SHARE = [
  { date: "15 Jun 2026", time: "19:00 WIB", title: { id: "Cara Masuk Industri Solar untuk Pemula", en: "Breaking into Solar for Beginners" }, mentor: "Bu Anindya", cred: { id: "Solar Project Lead · 12 thn", en: "Solar Project Lead · 12 yrs" }, filled: 12, cap: 20, minLevel: 0, initials: "AP", tone: "var(--gold)" },
  { date: "20 Jun 2026", time: "20:00 WIB", title: { id: "ESG Reporting: Dari Konsep ke Karier", en: "ESG Reporting: From Concept to Career" }, mentor: "Mbak Kirana", cred: { id: "Senior ESG Analyst · 8 thn", en: "Senior ESG Analyst · 8 yrs" }, filled: 8, cap: 20, minLevel: 1, initials: "KM", tone: "var(--srijau-forest)" },
  { date: "25 Jun 2026", time: "19:30 WIB", title: { id: "Kembali Bekerja Setelah Jeda: Strategi untuk Ibu", en: "Returning After a Break: Strategies for Mothers" }, mentor: "Bu Maharani", cred: { id: "Green Finance Lead · 15 thn", en: "Green Finance Lead · 15 yrs" }, filled: 18, cap: 20, minLevel: 0, initials: "MS", tone: "var(--srijau-wine)" },
  { date: "30 Jun 2026", time: "19:00 WIB", title: { id: "Transisi Karier dari Tambang ke EBT", en: "Career Transition from Coal to Renewables" }, mentor: "Pak Bayu", cred: { id: "Solar O&M Regional · 10 thn", en: "Solar O&M Regional · 10 yrs" }, filled: 5, cap: 20, minLevel: 0, initials: "BN", tone: "var(--clay)" },
];

const AVAIL = {
  available: { e: "🟢", t: { id: "Tersedia", en: "Available" } },
  busy:      { e: "🟡", t: { id: "Sibuk minggu ini", en: "Busy this week" } },
  leave:     { e: "⚪", t: { id: "Cuti", en: "On leave" } },
};

function raportForTier(tierId) { return RAPORT_DATA[tierId] || RAPORT_DATA.gratis; }

// ============================================================
//  SMALL SHARED BITS
// ============================================================
function VChip({ v, lang }) {
  const info = VERIF[v] || VERIF.self;
  return (
    <span className="inline-flex items-center gap-1.5" style={{
      padding: "3px 9px", borderRadius: 999, fontSize: 10.5, fontWeight: 700,
      background: "var(--ivory)", border: `1px solid ${info.dot}`, color: "var(--ink)",
    }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: info.dot }} />
      {trL(info.label, lang)}
    </span>
  );
}

function Avatar({ initials, tone, size = 52 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flexShrink: 0,
      background: `linear-gradient(150deg, color-mix(in srgb, ${tone} 78%, #fff) 0%, ${tone} 100%)`,
      display: "grid", placeItems: "center", color: "var(--ivory)",
      fontFamily: "var(--font-display)", fontWeight: 600, fontSize: size * 0.34,
      boxShadow: "inset 0 1px 0 rgba(255,255,255,.25)",
    }}>{initials}</div>
  );
}

// ============================================================
//  RAPORT STRIP (top of the Journey tab — always visible)
// ============================================================
function RaportStrip({ tierId, lang, onOpen }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const { ArrowRight } = LucideReact;
  const r = raportForTier(tierId);
  const lvl = RAPORT_LEVELS[r.levelIndex];
  const next = RAPORT_LEVELS[r.levelIndex + 1];
  const left = r.checklist.filter(c => c.s !== "done").length;

  return (
    <button onClick={onOpen} className="card w-full text-left anim-fade-up" style={{
      padding: 14, display: "flex", alignItems: "center", gap: 13,
      background: "linear-gradient(135deg, rgba(240,221,168,.5) 0%, var(--ivory) 70%)",
      borderColor: "rgba(200,155,92,.5)",
    }}>
      <div style={{
        width: 46, height: 46, borderRadius: 14, flexShrink: 0, display: "grid", placeItems: "center",
        background: "var(--ivory)", border: `1.5px solid ${lvl.color}`, fontSize: 24,
      }}>{lvl.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>{L("Raport Srijau-mu", "Your Srijau Report")}</div>
        <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.1 }}>{trL(lvl.name, lang)}</div>
        <div style={{ height: 6, borderRadius: 999, background: "var(--mist-faint)", marginTop: 6, overflow: "hidden" }}>
          <span style={{ display: "block", height: "100%", width: `${r.pct}%`, background: "var(--gradient-srijau)", borderRadius: 999 }} />
        </div>
        <div className="text-[11px] mt-1.5" style={{ color: "var(--sage)" }}>
          {next ? L(`${left} langkah lagi untuk naik ke ${trL(next.name, lang)}`, `${left} steps to reach ${trL(next.name, lang)}`)
                : L("Tingkat tertinggi tercapai — kamu kini mentor.", "Top level reached — you're now a mentor.")}
        </div>
      </div>
      <ArrowRight size={18} color="var(--srijau-wine)" style={{ flexShrink: 0 }} />
    </button>
  );
}

// ============================================================
//  N20 — RAPORT SRIJAU
// ============================================================
function RaportScreen({ profile, lang, onClose, onOpenMentor, onOpenEco, onOpenHome, ecoItems }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const { Share2, Check, Plus, FileText, Clock, Users, X, ArrowRight, MapPin, Briefcase } = LucideReact;
  const r = raportForTier(profile.tierId);
  const lvl = RAPORT_LEVELS[r.levelIndex];
  const next = RAPORT_LEVELS[r.levelIndex + 1];
  const [share, setShare] = useState(false);
  const [certModal, setCertModal] = useState(null);
  const username = (profile.name || "dewi").toLowerCase().replace(/\s+/g, "-") + "-" + (profile.city || "id").toLowerCase().split(" ")[0];

  const checkIcon = { done: "✓", doing: "🔄", todo: "🔓" };
  const checkColor = { done: "var(--srijau-forest)", doing: "var(--gold)", todo: "var(--mist-light)" };

  return (
    <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
      <Header title={L("Raport Srijau", "Srijau Report")} onBack={onClose} onHome={onOpenHome} />

      {/* 1 — identity header */}
      <section className="px-5 pt-4">
        <div className="flex items-center gap-3">
          <Avatar initials={(profile.name || "D").split(" ").map(w => w[0]).slice(0, 2).join("")} tone="var(--srijau-wine)" size={56} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="font-display" style={{ fontSize: 20, color: "var(--forest)", lineHeight: 1.1 }}>{profile.name}</div>
            <div className="text-[12px] mt-0.5" style={{ color: "var(--sage)" }}>{L("Bidang utama", "Main field")}: <b style={{ color: "var(--srijau-wine)" }}>{trL(r.field, lang)}</b></div>
          </div>
          <button onClick={() => setShare(true)} className="pill" style={{ flexShrink: 0, gap: 5 }}>
            <Share2 size={13} /> {L("Bagikan", "Share")}
          </button>
        </div>
      </section>

      {/* 2 — ring progress + checklist */}
      <section className="px-5 pt-6">
        <div className="card p-5 flex flex-col items-center" style={{ background: "linear-gradient(180deg, rgba(240,221,168,.35) 0%, var(--ivory) 70%)" }}>
          <div className="match-ring" style={{ "--p": r.pct, width: 150, height: 150 }}>
            <div className="inner">
              <div style={{ fontSize: 30, lineHeight: 1 }}>{lvl.emoji}</div>
              <div className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1 }}>{trL(lvl.name, lang)}</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>{r.pct}%</div>
            </div>
          </div>
          <div className="text-[12px] mt-3 text-center" style={{ color: "var(--sage)", fontWeight: 600 }}>
            {next ? L(`Menuju ${trL(next.name, lang)}`, `Toward ${trL(next.name, lang)}`) : L("Tingkat tertinggi 🎉", "Highest level 🎉")}
          </div>
          <div className="w-full mt-4 flex flex-col gap-2.5">
            {r.checklist.map((c, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span style={{
                  width: 22, height: 22, borderRadius: 999, flexShrink: 0, display: "grid", placeItems: "center",
                  background: c.s === "done" ? "var(--srijau-forest)" : "var(--ivory)",
                  border: c.s === "done" ? "none" : `1.5px solid ${checkColor[c.s]}`,
                  fontSize: c.s === "done" ? 12 : 11,
                  color: c.s === "done" ? "var(--ivory)" : checkColor[c.s],
                }}>
                  {c.s === "done" ? <Check size={13} strokeWidth={3} /> : checkIcon[c.s]}
                </span>
                <span className="text-[13.5px]" style={{ color: c.s === "todo" ? "var(--sage)" : "var(--ink)", lineHeight: 1.3 }}>
                  {trL(c.t, lang)}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[11px] mt-4 text-center" style={{ color: "var(--clay)", fontWeight: 600, lineHeight: 1.4 }}>
            {L("Naik tingkat hanya lewat aktivitas nyata — bukan dengan membayar.", "You level up only through real activity — never by paying.")}
          </div>
        </div>
      </section>

      {/* 3 — certificates */}
      <section className="px-5 pt-7">
        <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Koleksi sertifikat", "Certificate collection")}</div>
        {r.certs.length === 0 && (
          <div className="card p-4 text-[13px]" style={{ color: "var(--sage)", lineHeight: 1.5 }}>
            {L("Belum ada sertifikat. Selesaikan kursus pertamamu untuk membukanya 🌱", "No certificates yet. Finish your first course to unlock one 🌱")}
          </div>
        )}
        <div className="flex flex-col gap-2.5">
          {r.certs.map((c, i) => (
            <button key={i} onClick={() => setCertModal(c)} className="card text-left p-3.5 flex items-center gap-3">
              <div style={{ width: 40, height: 40, borderRadius: 11, background: "rgba(46,105,81,.1)", color: "var(--srijau-forest)", display: "grid", placeItems: "center", flexShrink: 0 }}><FileText size={18} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="font-display" style={{ fontSize: 14.5, color: "var(--forest)", lineHeight: 1.15 }}>{c.name}</div>
                <div className="text-[11.5px] mt-0.5" style={{ color: "var(--sage)" }}>{c.org} · {c.date}</div>
                <div className="mt-1.5"><VChip v={c.v} lang={lang} /></div>
              </div>
            </button>
          ))}
        </div>
        <button onClick={() => setCertModal({ self: true })} className="btn btn-leaf w-full mt-3" style={{ fontSize: 13.5 }}>
          <Plus size={16} /> {L("Tambah sertifikat dari luar Srijau", "Add a certificate from outside Srijau")}
        </button>
      </section>

      {/* 3b — EcoPulse Dampak Daerah (Profesional only — natural mid-Raport) */}
      {profile.tierId === "profesional" && (
        <DampakDaerahSection profile={profile} lang={lang} onOpenEco={onOpenEco} items={ecoItems} />
      )}

      {/* 4 — career status timeline */}
      <section className="px-5 pt-7">
        <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Pengalaman & status karier", "Experience & career status")}</div>
        <div className="card p-4">
          <div className="flex items-start gap-3">
            <Briefcase size={16} color="var(--srijau-forest)" style={{ marginTop: 2, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="text-[14px]" style={{ color: "var(--ink)", fontWeight: 600, lineHeight: 1.3 }}>{trL(r.status.now, lang)}</div>
              {r.status.verified && (
                <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[12px]" style={{ color: "var(--srijau-forest)", fontWeight: 700 }}><Check size={13} strokeWidth={3} /> {r.status.org}</span>
                  <VChip v="partner" lang={lang} />
                </div>
              )}
            </div>
          </div>
          {r.status.prev.length > 0 && (
            <div className="mt-3 pt-3 flex flex-col gap-1.5" style={{ borderTop: "1px dashed var(--mist-light)" }}>
              {r.status.prev.map((p, i) => (
                <div key={i} className="text-[12.5px]" style={{ color: "var(--sage)" }}>· {trL(p, lang)}</div>
              ))}
            </div>
          )}
        </div>
        <button className="btn btn-ghost w-full mt-2.5" style={{ fontSize: 13 }}>{L("📝 Update statusku", "📝 Update my status")}</button>
      </section>

      {/* 5 — learning hours & mentors */}
      <section className="px-5 pt-7">
        <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Jam belajar & mentor", "Learning hours & mentors")}</div>
        <div className="card p-4">
          <div className="flex items-center gap-2">
            <Clock size={18} color="var(--gold)" />
            <span className="font-display" style={{ fontSize: 26, color: "var(--forest)", lineHeight: 1 }}>{r.hours}</span>
            <span className="text-[12px]" style={{ color: "var(--sage)" }}>{L("jam belajar di Srijau", "learning hours on Srijau")}</span>
          </div>
          {r.mentors.length > 0 ? (
            <div className="mt-3 pt-3 flex flex-col gap-2" style={{ borderTop: "1px dashed var(--mist-light)" }}>
              {r.mentors.map((m, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <Users size={15} color="var(--srijau-forest)" />
                  <span className="text-[13px]" style={{ color: "var(--ink)" }}><b>{m.name}</b> · <span style={{ color: "var(--sage)" }}>{trL(m.role, lang)}</span></span>
                </div>
              ))}
              <button onClick={onOpenMentor} className="text-[12px] mt-1 text-left" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>{L("Lihat semua sesi", "See all sessions")} →</button>
            </div>
          ) : (
            <button onClick={onOpenMentor} className="text-[12px] mt-3 text-left" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>{L("Temukan mentor pertamamu", "Find your first mentor")} →</button>
          )}
        </div>
      </section>

      {/* 6 — certification partners */}
      <section className="px-5 pt-7 pb-10">
        <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".12em" }}>{L("Kerja sama sertifikasi", "Certification partners")}</div>
        <div className="card p-4">
          {[["Nasional", CERT_PARTNERS.nasional], ["Internasional", CERT_PARTNERS.internasional]].map(([h, arr]) => (
            <div key={h} className="mb-3 last:mb-0">
              <div className="text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--sage)", fontWeight: 700 }}>{h}</div>
              <div className="flex flex-wrap gap-1.5">
                {arr.map(p => <span key={p} className="pill" style={{ fontSize: 10.5, padding: "4px 9px" }}>{p}</span>)}
              </div>
            </div>
          ))}
          <div className="serif-accent mt-2" style={{ fontSize: 14.5, color: "var(--forest)", lineHeight: 1.35 }}>
            {L("Sertifikatmu di Srijau diakui oleh ekosistem nasional dan internasional.", "Your Srijau certificates are recognized across national and international ecosystems.")}
          </div>
        </div>
      </section>

      {/* share modal */}
      {share && (
        <div className="absolute inset-0 z-60" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div onClick={() => setShare(false)} style={{ position: "absolute", inset: 0, background: "rgba(26,22,18,.4)" }} />
          <div className="toast-in" style={{ position: "relative", background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: "10px 20px 24px", maxHeight: "80%", overflowY: "auto" }}>
            <div style={{ width: 40, height: 5, borderRadius: 999, background: "var(--mist-light)", margin: "0 auto 14px" }} />
            <div className="flex items-center justify-between">
              <h3 className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>{L("Bagikan Raport-mu", "Share your Report")}</h3>
              <button onClick={() => setShare(false)} style={{ color: "var(--sage)" }}><X size={20} /></button>
            </div>
            <p className="text-[13px] mt-1" style={{ color: "var(--sage)", lineHeight: 1.45 }}>
              {L("Link publik untuk melamar kerja. Hanya sertifikat 🟢 & 🔵 yang tampil — yang 🟡 disembunyikan otomatis.", "A public link for job applications. Only 🟢 & 🔵 certificates show — 🟡 are hidden automatically.")}
            </p>
            <div className="card p-3 mt-3 flex items-center justify-between gap-2" style={{ background: "var(--ivory)" }}>
              <span className="text-[13px] truncate" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>srijau.id/raport/{username}</span>
              <button className="pill pill-leaf" style={{ flexShrink: 0 }}>{L("Salin", "Copy")}</button>
            </div>
            <div className="card p-4 mt-3" style={{ background: "var(--sand)" }}>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Pratinjau publik", "Public preview")}</div>
              <div className="font-display mt-1" style={{ fontSize: 16, color: "var(--forest)" }}>{profile.name} · {profile.city}</div>
              <div className="text-[12px]" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>{lvl.emoji} {trL(lvl.name, lang)} · {trL(r.field, lang)}</div>
              <div className="text-[12px] mt-2" style={{ color: "var(--sage)" }}>{r.certs.filter(c => c.v !== "self").length} {L("sertifikat terverifikasi tampil", "verified certificates shown")}</div>
              {profile.tierId === "profesional" && <DampakDaerahPublic profile={profile} lang={lang} items={ecoItems} />}
              <button className="btn btn-leaf w-full mt-3" style={{ fontSize: 13 }}>{L(`Tertarik dengan ${(profile.name || "").split(" ")[0]}? Hubungi via Srijau`, `Interested in ${(profile.name || "").split(" ")[0]}? Reach out via Srijau`)} →</button>
            </div>
          </div>
        </div>
      )}

      {/* cert modal (mock PDF / self-assign) */}
      {certModal && (
        <div className="absolute inset-0 z-60" style={{ display: "grid", placeItems: "center", padding: 20 }}>
          <div onClick={() => setCertModal(null)} style={{ position: "absolute", inset: 0, background: "rgba(26,22,18,.45)" }} />
          <div className="anim-scale-in" style={{ position: "relative", width: "100%", maxWidth: 320, background: "var(--cream)", borderRadius: 22, padding: 20 }}>
            <div className="flex items-center justify-between">
              <h3 className="font-display" style={{ fontSize: 17, color: "var(--forest)" }}>{certModal.self ? L("Tambah sertifikat", "Add certificate") : certModal.name}</h3>
              <button onClick={() => setCertModal(null)} style={{ color: "var(--sage)" }}><X size={19} /></button>
            </div>
            {certModal.self ? (
              <div className="mt-3 flex flex-col gap-2.5">
                <input placeholder={L("Nama sertifikat", "Certificate name")} style={raField} />
                <input placeholder={L("Lembaga penerbit", "Issuing body")} style={raField} />
                <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--sage)" }}><VChip v="self" lang={lang} /> {L("akan dilabeli jujur", "will be labeled honestly")}</div>
                <button onClick={() => setCertModal(null)} className="btn btn-gold w-full" style={{ fontSize: 14 }}>{L("Simpan", "Save")}</button>
              </div>
            ) : (
              <div className="mt-3">
                <div className="card p-5 text-center" style={{ background: "var(--ivory)", borderStyle: "dashed" }}>
                  <div style={{ fontSize: 34 }}>📜</div>
                  <div className="serif-accent mt-2" style={{ fontSize: 16, color: "var(--srijau-wine)" }}>{certModal.name}</div>
                  <div className="text-[12px] mt-1" style={{ color: "var(--sage)" }}>{certModal.org} · {certModal.date}</div>
                  <div className="mt-2 flex justify-center"><VChip v={certModal.v} lang={lang} /></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
const raField = { width: "100%", borderRadius: 12, border: "1px solid var(--mist)", background: "var(--ivory)", padding: "11px 12px", fontSize: 14, color: "var(--ink)", fontFamily: "var(--font-body)", outline: "none" };

// ============================================================
//  <MentorCard>
// ============================================================
function MentorCard({ m, lang, userLevel, onChat, onBook }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const { Star, MapPin, MessageCircle, Calendar, Lock } = LucideReact;
  const locked = m.minLevel > userLevel;
  const av = AVAIL[m.avail];

  return (
    <div className="card p-4 flex flex-col" style={{ opacity: locked ? 0.92 : 1 }}>
      <div className="flex items-start gap-3">
        <Avatar initials={m.initials} tone={m.tone} size={54} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.1 }}>{m.name}</div>
          <div className="text-[12px] mt-0.5" style={{ color: "var(--sage)" }}>{trL(m.role, lang)} · {m.years} {L("thn", "yrs")}</div>
          <div className="text-[11.5px] mt-1 flex items-center gap-1.5" style={{ color: "var(--sage)" }}>
            <MapPin size={11} /> {m.city} · {av.e} {trL(av.t, lang)}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 flex flex-col gap-1 text-[12px]" style={{ borderTop: "1px solid var(--mist-faint)", color: "var(--ink)" }}>
        <div>💼 {m.work}</div>
        <div>🎓 {m.edu}</div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {m.skills.map(s => <span key={s} className="pill pill-leaf" style={{ fontSize: 10, padding: "3px 8px" }}>{s}</span>)}
      </div>

      <div className="mt-3 pt-3 flex items-center gap-1.5" style={{ borderTop: "1px solid var(--mist-faint)" }}>
        <Star size={14} color="var(--gold)" fill="var(--gold)" />
        <span className="font-display" style={{ fontSize: 14, color: "var(--forest)" }}>{m.rating}</span>
        <span className="text-[12px]" style={{ color: "var(--sage)" }}>({m.sessions} {L("sesi", "sessions")})</span>
      </div>
      <div className="serif-accent mt-2" style={{ fontSize: 15, color: "var(--srijau-wine)", lineHeight: 1.35 }}>"{trL(m.why, lang)}"</div>

      {locked ? (
        <div className="mt-3 flex items-center justify-center gap-2" style={{ padding: "11px", borderRadius: 999, background: "rgba(200,155,92,.14)", border: "1px dashed var(--gold)", color: "#6b4a1e", fontSize: 12.5, fontWeight: 700 }}>
          <Lock size={14} /> {L(`Akses setelah kamu ${trL(RAPORT_LEVELS[m.minLevel].name, lang)}`, `Unlocks once you're ${trL(RAPORT_LEVELS[m.minLevel].name, lang)}`)}
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2">
          <button onClick={() => onChat(m)} className="btn btn-leaf" style={{ flex: 1, fontSize: 13, minHeight: 44 }}><MessageCircle size={15} /> {L("Chat", "Chat")}</button>
          <button onClick={() => onBook(m)} className="btn btn-gold" style={{ flex: 1, fontSize: 13, minHeight: 44 }}><Calendar size={15} /> {L("Pesan sesi", "Book")}</button>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  N21 — MENTOR NETWORK
// ============================================================
function MentorNetworkScreen({ profile, lang, onToast, onApply }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const { Calendar, Users, Search, UserPlus, Lock, Check, ArrowRight, MessageCircle } = LucideReact;
  const userLevel = raportForTier(profile.tierId).levelIndex;
  const [tab, setTab] = useState("share");
  const [fField, setFField] = useState("all");
  const [matchOnly, setMatchOnly] = useState(false);

  const tabs = [
    { k: "share", l: L("Expert Share", "Expert Share") },
    { k: "course", l: L("Mentor Kursus", "Course Mentors") },
    { k: "find", l: L("Cari Mentor", "Find a Mentor") },
  ];
  const fields = [
    { k: "all", l: L("Semua", "All") }, { k: "surya", l: "Surya" }, { k: "esg", l: "ESG" },
    { k: "finance", l: "Green Finance" }, { k: "transisi", l: L("Transisi", "Transition") },
  ];

  const onChat = (m) => onToast(L(`3 pesan gratis pertama dengan ${m.name.split(" ").slice(0, 2).join(" ")} terbuka.`, `First 3 free messages with ${m.name.split(" ").slice(0, 2).join(" ")} unlocked.`));
  const onBook = (m) => onToast(L(`Permintaan sesi 1-on-1 ke ${m.name.split(" ").slice(0, 2).join(" ")} terkirim.`, `1-on-1 session request sent to ${m.name.split(" ").slice(0, 2).join(" ")}.`));

  const filtered = MENTOR_PROFILES.filter(m =>
    (fField === "all" || m.field === fField) && (!matchOnly || m.minLevel <= userLevel)
  );

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={L("Mentor", "Mentors")} />

      {/* browse tabs — a clean segmented control; "Daftar jadi Mentor" is a
          separate button (a CTA, not a tab) so the action reads clearly. */}
      <div className="px-5 pt-3">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, padding: 4, background: "var(--sand)", borderRadius: 999, border: "1px solid var(--mist)" }}>
          {tabs.map(tb => {
            const active = tab === tb.k;
            return (
              <button key={tb.k} onClick={() => setTab(tb.k)} style={{
                padding: "8px 4px", borderRadius: 999, fontSize: 12.5, fontWeight: 700, lineHeight: 1.1,
                background: active ? "var(--forest)" : "transparent",
                color: active ? "var(--cream)" : "var(--sage)",
                transition: "background .18s ease, color .18s ease",
              }}>{tb.l}</button>
            );
          })}
        </div>
        <button onClick={() => setTab("apply")} className="btn w-full" style={{
          marginTop: 10, fontSize: 13.5, padding: "11px 16px", minHeight: 46,
          background: tab === "apply" ? "var(--srijau-forest)" : "transparent",
          color: tab === "apply" ? "var(--cream)" : "var(--srijau-forest)",
          border: "1.5px solid var(--srijau-forest)",
        }}>
          <UserPlus size={16} /> {L("Daftar jadi Mentor", "Become a Mentor")}
        </button>
      </div>

      {/* TAB 1 — Expert Share */}
      {tab === "share" && (
        <section className="px-5 pt-5">
          <h2 className="font-display" style={{ fontSize: 21, color: "var(--forest)", lineHeight: 1.15 }}>{L("Sesi grup tematik dari para ahli industri.", "Themed group sessions from industry experts.")}</h2>
          <div className="mt-4 flex flex-col gap-3">
            {EXPERT_SHARE.map((s, i) => {
              const full = s.filled >= s.cap;
              const locked = s.minLevel > userLevel;
              return (
                <div key={i} className="card p-4">
                  <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>
                    <Calendar size={13} /> {s.date} · {s.time}
                  </div>
                  <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.2 }}>{trL(s.title, lang)}</div>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <Avatar initials={s.initials} tone={s.tone} size={36} />
                    <div>
                      <div className="text-[13px]" style={{ color: "var(--ink)", fontWeight: 600 }}>{s.mentor}</div>
                      <div className="text-[11px]" style={{ color: "var(--sage)" }}>{trL(s.cred, lang)}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[11.5px]" style={{ color: full ? "var(--srijau-wine)" : "var(--sage)", fontWeight: 600 }}>{s.filled}/{s.cap} {L("terisi", "filled")}</span>
                      <span className="pill" style={{ fontSize: 9.5, padding: "2px 8px" }}>{RAPORT_LEVELS[s.minLevel].emoji} {trL(RAPORT_LEVELS[s.minLevel].name, lang)}+</span>
                    </div>
                  </div>
                  {locked ? (
                    <div className="mt-3 flex items-center justify-center gap-2" style={{ padding: 10, borderRadius: 999, background: "rgba(200,155,92,.14)", border: "1px dashed var(--gold)", color: "#6b4a1e", fontSize: 12, fontWeight: 700 }}>
                      <Lock size={13} /> {L(`Terkunci — naik ke ${trL(RAPORT_LEVELS[s.minLevel].name, lang)}`, `Locked — reach ${trL(RAPORT_LEVELS[s.minLevel].name, lang)}`)}
                    </div>
                  ) : full ? (
                    <button disabled className="btn btn-leaf w-full mt-3" style={{ fontSize: 13, opacity: .5, cursor: "not-allowed" }}>{L("Penuh", "Full")}</button>
                  ) : (
                    <button onClick={() => onToast(L(`Kamu terdaftar di "${trL(s.title, lang)}".`, `You're registered for "${trL(s.title, lang)}".`))} className="btn btn-gold w-full mt-3" style={{ fontSize: 13.5 }}>{L("Daftar sesi", "Register")} <ArrowRight size={15} /></button>
                  )}
                </div>
              );
            })}
          </div>
          <div className="text-[11px] uppercase tracking-wider mt-6 mb-2" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Sesi sebelumnya", "Past sessions")}</div>
          <div className="card p-3.5 flex items-center justify-between">
            <div className="text-[13px]" style={{ color: "var(--ink)" }}>{L("Rekaman: Dasar Karbon untuk Pemula", "Recording: Carbon Basics for Beginners")}</div>
            <button onClick={() => onToast(L("Memutar rekaman…", "Playing recording…"))} className="pill pill-leaf" style={{ flexShrink: 0 }}>▶ {L("Tonton", "Watch")}</button>
          </div>
        </section>
      )}

      {/* TAB 2 — Course mentors */}
      {tab === "course" && (
        <section className="px-5 pt-5">
          <h2 className="font-display" style={{ fontSize: 21, color: "var(--forest)", lineHeight: 1.15 }}>{L("Mentor di setiap kursusmu — sudah otomatis terhubung.", "A mentor in every course — already connected.")}</h2>
          <div className="mt-4 flex flex-col gap-2.5">
            {[
              { course: L("Solar PV Design", "Solar PV Design"), mentor: "Bu Anindya", initials: "AP", tone: "var(--gold)", active: true },
              { course: L("ESG Reporting Dasar", "ESG Reporting Basics"), mentor: "Mbak Kirana", initials: "KM", tone: "var(--srijau-forest)", active: true },
            ].map((c, i) => (
              <button key={i} onClick={() => onChat({ name: c.mentor })} className="card text-left p-3.5 flex items-center gap-3">
                <Avatar initials={c.initials} tone={c.tone} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="text-[13.5px]" style={{ color: "var(--forest)", fontWeight: 700 }}>{c.mentor}</div>
                  <div className="text-[11px]" style={{ color: "var(--sage)" }}>{L("Mentor Kursus", "Course Mentor")}: {c.course}</div>
                </div>
                <MessageCircle size={17} color="var(--srijau-wine)" />
              </button>
            ))}
          </div>
          <div className="text-[11px] uppercase tracking-wider mt-6 mb-2" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Selesai", "Completed")}</div>
          <div className="card p-3.5 text-[12.5px]" style={{ color: "var(--sage)", lineHeight: 1.4 }}>
            {L("Mentor kursus yang sudah lulus tetap bisa dihubungi 30 hari setelah kelas.", "Mentors from completed courses stay reachable for 30 days after class.")}
          </div>
        </section>
      )}

      {/* TAB 3 — Find a mentor */}
      {tab === "find" && (
        <section className="px-5 pt-5">
          <div className="snap-x" style={{ gap: 8 }}>
            {fields.map(f => (
              <button key={f.k} onClick={() => setFField(f.k)} className="pill" style={{
                whiteSpace: "nowrap",
                background: fField === f.k ? "var(--srijau-wine)" : "var(--ivory)",
                color: fField === f.k ? "var(--cream)" : "var(--forest)",
                borderColor: fField === f.k ? "var(--srijau-wine)" : "var(--mist)",
              }}>{f.l}</button>
            ))}
          </div>
          <button onClick={() => setMatchOnly(v => !v)} className="mt-3 flex items-center gap-2.5 w-full text-left">
            <span style={{ width: 40, height: 23, borderRadius: 999, background: matchOnly ? "var(--srijau-forest)" : "var(--mist)", position: "relative", transition: "background .2s", flexShrink: 0 }}>
              <span style={{ position: "absolute", top: 2.5, left: matchOnly ? 20 : 2.5, width: 18, height: 18, borderRadius: 999, background: "var(--ivory)", transition: "left .2s" }} />
            </span>
            <span className="text-[13px]" style={{ color: "var(--ink)", fontWeight: 600 }}>{L("Cocok untuk tingkatku", "Matched to my level")}</span>
          </button>

          <div className="mt-4 flex flex-col gap-3">
            {filtered.map(m => <MentorCard key={m.id} m={m} lang={lang} userLevel={userLevel} onChat={onChat} onBook={onBook} />)}
            {filtered.length === 0 && <div className="card p-4 text-[13px]" style={{ color: "var(--sage)" }}>{L("Tidak ada mentor di filter ini.", "No mentors match this filter.")}</div>}
          </div>
        </section>
      )}

      {/* TAB 4 — Become a mentor */}
      {tab === "apply" && (
        <section className="px-5 pt-5">
          <div className="card p-5" style={{ background: "var(--gradient-srijau)", border: "none" }}>
            <h2 className="font-display" style={{ fontSize: 21, color: "var(--ivory)", lineHeight: 1.15 }}>{L("Bagikan ilmu, bangun karier perempuan lain.", "Share your knowledge, build other women's careers.")}</h2>
            <p className="mt-2 text-[13.5px]" style={{ color: "rgba(255,254,250,.88)", lineHeight: 1.5 }}>{L("Jadi mentor di Srijau.", "Become a mentor at Srijau.")}</p>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            {[
              { e: "🎓", h: L("Apa yang kamu lakukan", "What you do"), d: L("Sesi grup, 1-on-1, atau mentor kursus partner.", "Group sessions, 1-on-1, or partner course mentoring.") },
              { e: "🕒", h: L("Komitmen waktu", "Time commitment"), d: L("Fleksibel — mulai dari 2 jam per bulan.", "Flexible — from 2 hours a month.") },
              { e: "💛", h: L("Apa yang kamu dapat", "What you get"), d: L("Honor sesi, jejaring, dan dampak sosial nyata.", "Session honorarium, network, and real social impact.") },
            ].map((p, i) => (
              <div key={i} className="card p-3.5 flex items-start gap-3">
                <span style={{ fontSize: 22 }}>{p.e}</span>
                <div>
                  <div className="font-display" style={{ fontSize: 14.5, color: "var(--forest)" }}>{p.h}</div>
                  <div className="text-[12.5px] mt-0.5" style={{ color: "var(--sage)", lineHeight: 1.4 }}>{p.d}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={onApply} className="btn btn-gold w-full mt-5" style={{ fontSize: 15 }}>{L("Mulai aplikasi mentor", "Start mentor application")} <ArrowRight size={17} /></button>
        </section>
      )}
    </div>
  );
}

// ============================================================
//  N22 — MENTOR APPLICATION (5 steps)
// ============================================================
function MentorApplyScreen({ lang, onClose }) {
  const L = (id, en) => (lang === "en" ? en : id);
  const { ArrowRight, ArrowLeft, Check } = LucideReact;
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [why, setWhy] = useState("");
  const total = 5;

  const sections = [
    { title: L("Identitas", "Identity"), fields: [L("Foto profil (upload)", "Profile photo (upload)"), L("Nama lengkap", "Full name"), L("No WhatsApp", "WhatsApp number"), L("Lokasi", "Location"), L("Email", "Email"), L("LinkedIn URL (opsional)", "LinkedIn URL (optional)")] },
    { title: L("Latar belakang profesional", "Professional background"), fields: [L("Peran & perusahaan saat ini", "Current role & company"), L("Tahun pengalaman sektor hijau", "Years in the green sector"), L("Riwayat 3 perusahaan terakhir", "Last 3 companies"), L("Pendidikan", "Education"), L("Sertifikasi yang dimiliki", "Certifications held")] },
    { title: L("Keahlian yang ditawarkan", "Skills offered"), fields: [L("Bidang utama", "Main field"), L("3–5 chip keahlian spesifik", "3–5 specific skill chips"), L("Bahasa (ID / EN / Daerah)", "Language (ID / EN / Local)"), L("Sesi yang bersedia", "Sessions you'll offer")] },
  ];

  if (done) {
    const timeline = [
      L("Pengajuan terkirim", "Application sent"),
      L("Review tim Srijau · 7 hari kerja", "Srijau team review · 7 business days"),
      L("Wawancara singkat", "Short interview"),
      L("Terverifikasi", "Verified"),
      L("Aktif sebagai mentor", "Active as a mentor"),
    ];
    return (
      <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
        <Header title={L("Aplikasi Mentor", "Mentor Application")} onBack={onClose} />
        <div className="px-5 pt-8 text-center">
          <div style={{ width: 70, height: 70, borderRadius: 22, margin: "0 auto", background: "var(--gradient-srijau)", display: "grid", placeItems: "center" }}>
            <Check size={34} color="var(--ivory)" strokeWidth={3} />
          </div>
          <h2 className="font-display mt-5" style={{ fontSize: 25, color: "var(--forest)", lineHeight: 1.15 }}>{L("Terima kasih sudah mendaftar.", "Thank you for applying.")}</h2>
          <p className="mt-2 text-[14px]" style={{ color: "var(--sage)", lineHeight: 1.5 }}>{L("Tim Srijau akan meninjau aplikasimu dalam 7 hari kerja.", "The Srijau team will review your application within 7 business days.")}</p>
        </div>
        <div className="px-5 pt-7 pb-10">
          <div className="flex flex-col gap-0">
            {timeline.map((s, i) => (
              <div key={i} className="flex items-start gap-3" style={{ paddingBottom: i < timeline.length - 1 ? 18 : 0 }}>
                <div className="flex flex-col items-center" style={{ flexShrink: 0 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 999, background: i === 0 ? "var(--srijau-forest)" : "var(--ivory)", border: i === 0 ? "none" : "1.5px solid var(--mist)", display: "grid", placeItems: "center", color: "var(--ivory)" }}>{i === 0 && <Check size={12} strokeWidth={3} />}</span>
                  {i < timeline.length - 1 && <span style={{ width: 1.5, flex: 1, minHeight: 18, background: "var(--mist)" }} />}
                </div>
                <span className="text-[13.5px]" style={{ color: i === 0 ? "var(--forest)" : "var(--sage)", fontWeight: i === 0 ? 700 : 500, marginTop: 1 }}>{s}</span>
              </div>
            ))}
          </div>
          <button onClick={onClose} className="btn btn-gold w-full mt-7" style={{ fontSize: 14.5 }}>{L("Kembali ke Mentor", "Back to Mentors")}</button>
        </div>
      </div>
    );
  }

  const isLast = step === total - 1;
  return (
    <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
      <Header title={L("Daftar Jadi Mentor", "Become a Mentor")} onBack={onClose} />
      <div className="px-5 pt-4 flex items-center gap-3">
        <GrainProgress total={total} current={step} />
        <span className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Langkah", "Step")} {step + 1}/{total}</span>
      </div>

      <div className="px-5 pt-5 pb-10">
        {step < 3 && (
          <>
            <div className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{sections[step].title}</div>
            <div className="mt-4 flex flex-col gap-2.5">
              {sections[step].fields.map((f, i) => (
                <input key={i} placeholder={f} style={raField} />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{L("Motivasi & komitmen", "Motivation & commitment")}</div>
            <div className="mt-4">
              <div className="text-[13px] font-semibold mb-2" style={{ color: "var(--forest)" }}>{L("Satu kalimat untuk kartu profilmu — mengapa kamu jadi mentor?", "One line for your profile card — why do you mentor?")}</div>
              <textarea value={why} onChange={e => setWhy(e.target.value.slice(0, 200))} rows={3} placeholder={L("Tulis dari hati…", "Write from the heart…")} style={{ ...raField, resize: "none" }} />
              <div className="text-right text-[11px] mt-1" style={{ color: "var(--sage)" }}>{why.length}/200</div>
            </div>
            <div className="text-[13px] font-semibold mt-3 mb-2" style={{ color: "var(--forest)" }}>{L("Komitmen waktu per bulan", "Time per month")}</div>
            <div className="flex gap-2">
              {["2–4 jam", "4–8 jam", "8+ jam"].map((o, i) => (
                <span key={i} className="pill" style={{ flex: 1, justifyContent: "center", padding: "9px 0" }}>{o}</span>
              ))}
            </div>
          </>
        )}

        {isLast && (
          <>
            <div className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{L("Tinjau & kirim", "Review & submit")}</div>
            <div className="text-[12.5px] mt-1 mb-3" style={{ color: "var(--sage)" }}>{L("Beginilah kartu profilmu akan tampil:", "Here's how your profile card will appear:")}</div>
            <MentorCard
              m={{ name: L("Namamu", "Your name"), role: { id: "Peranmu", en: "Your role" }, years: "—", city: L("Kotamu", "Your city"), avail: "available", work: "—", edu: "—", skills: ["Keahlian 1", "Keahlian 2"], rating: "—", sessions: 0, minLevel: 0, initials: "✦", tone: "var(--srijau-forest)", why: { id: why || "Kalimat motivasimu akan tampil di sini.", en: why || "Your motivation line will appear here." } }}
              lang={lang} userLevel={0} onChat={() => {}} onBook={() => {}}
            />
            <label className="flex items-start gap-2.5 mt-4 text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.4 }}>
              <input type="checkbox" defaultChecked style={{ marginTop: 2, width: 18, height: 18, accentColor: "var(--srijau-forest)" }} />
              {L("Saya menyetujui Kode Etik Mentor Srijau.", "I agree to the Srijau Mentor Code of Conduct.")}
            </label>
          </>
        )}
      </div>

      <div style={{ position: "sticky", bottom: 0, background: "rgba(250,246,240,.96)", backdropFilter: "blur(12px)", borderTop: "1px solid var(--mist)", padding: "12px 16px calc(12px + env(safe-area-inset-bottom,0px))", display: "flex", gap: 10 }}>
        {step > 0 && <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost" style={{ flexShrink: 0, minHeight: 48 }}><ArrowLeft size={16} /> {L("Kembali", "Back")}</button>}
        {isLast ? (
          <button onClick={() => setDone(true)} className="btn btn-gold" style={{ flex: 1, minHeight: 48 }}>{L("Kirim aplikasi mentor", "Submit application")} <Check size={17} strokeWidth={2.6} /></button>
        ) : (
          <button onClick={() => setStep(s => s + 1)} className="btn btn-leaf" style={{ flex: 1, minHeight: 48 }}>{L("Lanjut", "Continue")} <ArrowRight size={17} /></button>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  RaportStrip, RaportScreen, MentorCard, MentorNetworkScreen, MentorApplyScreen,
  RAPORT_LEVELS, RAPORT_DATA, MENTOR_PROFILES, raportForTier,
});
