// impact.jsx — "Bagaimana Kami Mengukur Dampak" (S7 landing section) + the two
// deep-dive screens it links to: N17 "Jalan Perubahan Srijau" (theory of change)
// and N19 "Metodologi Lengkap". Bahasa sehari-hari, no jargon, no mock numbers —
// every figure is an <EmptyMetric>. Uses ONLY DeCarbonHub tokens + the existing
// component vocabulary (.font-display = Clash Display, .serif-accent = Instrument
// Serif italic, .card, .pill, .btn-*). bilingual via lang + L().

// ---------- Disciplined empty metric ----------
// A calm placeholder where a number will go. Sprout/Hourglass icon, em-dash
// value, italic caption explaining when it becomes available.
function EmptyMetric({ label, caption, icon = "Hourglass" }) {
  const Icon = LucideReact[icon] || LucideReact.Hourglass;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      padding: "12px 14px", borderRadius: 16,
      background: "rgba(241,234,224,.6)", border: "1px dashed var(--mist-light)"
    }}>
      <div style={{ width: 34, height: 34, borderRadius: 11, flexShrink: 0, background: "rgba(154,147,135,.14)", display: "grid", placeItems: "center" }}>
        <Icon size={17} color="var(--sage)" strokeWidth={1.7} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div className="flex items-baseline gap-2">
          <span className="font-display" style={{ fontSize: 22, color: "var(--mist-light)", lineHeight: 1 }}>—</span>
          <span className="text-[12px]" style={{ color: "var(--forest)", fontWeight: 600, lineHeight: 1.2 }}>{label}</span>
        </div>
        <div className="serif-accent" style={{ fontSize: 13.5, color: "var(--sage)", lineHeight: 1.35, marginTop: 3 }}>{caption}</div>
      </div>
    </div>);

}

// Semaphore dot colors — warm, on-palette status indicators.
const SEMA = {
  green: "#2E6951", // forest
  yellow: "#C89B5C", // gold
  orange: "#B5662F", // warm amber-clay
  red: "#7B2D3F", // wine
  blue: "#2A6F97" // restrained trust-blue (audited only)
};

// The 5 stages of "Jalan Perubahan" — shared by S7 part 2 and N17.
function changeFlow(L) {
  return [
  {
    title: L("Yang kami pegang", "What we hold"),
    body: L("Tim kecil, dana, mitra perusahaan dan pelatihan, konten cerita, dan platform digital.",
    "A small team, funding, company and training partners, story content, and the digital platform.")
  },
  {
    title: L("Yang kami lakukan", "What we do"),
    body: L("Diagnostik 90 detik · Jalur Karierku pribadi · mempertemukan dengan lowongan dan kursus · mentor · pendampingan sampai hasilnya nyata.",
    "90-second diagnostic · personal Jalur Karierku · matching with jobs and courses · mentors · support until results are real.")
  },
  {
    title: L("Yang langsung terlihat", "What's immediately visible"),
    body: L("Perempuan masuk ke platform · menyelesaikan diagnostik · menyimpan jalur kariernya · mengirim lamaran pertama.",
    "Women join the platform · finish the diagnostic · save their career path · send a first application.")
  },
  {
    title: L("Yang berubah dalam hidup", "What changes in life"),
    rows: [
    { t: L("Dalam 6 bulan", "Within 6 months"), d: L("memulai jalur, selesai kursus pertama, mengirim lamaran pertama.", "start the path, finish a first course, send a first application.") },
    { t: L("6–12 bulan", "6–12 months"), d: L("mendapat sertifikat, dapat pekerjaan hijau pertama, usaha berjalan, penghasilan naik.", "earn a certificate, land a first green job, a business runs, income rises.") },
    { t: L("1–3 tahun", "1–3 years"), d: L("bertahan di karier, naik posisi, pendapatan keluarga lebih stabil.", "stay in the career, get promoted, family income grows steadier.") }]

  },
  {
    title: L("Yang berubah lebih luas", "What changes more broadly"),
    body: L("Kontribusi ke target nasional 1,8 juta pekerjaan hijau di 2030 · pergeseran partisipasi kerja perempuan · pengurangan jurang upah · ketahanan keluarga menghadapi transisi iklim.",
    "Contribution to the national target of 1.8 million green jobs by 2030 · shifts in women's labor participation · narrowing the wage gap · family resilience through the climate transition.")
  }];

}

// Card background gradient cream→leaf-tint across the 5 flow stages.
function flowBg(i, n) {
  const t = i / (n - 1); // 0..1
  // blend toward a low-opacity leaf wash
  return `linear-gradient(180deg, rgba(46,105,81,${(0.03 + t * 0.10).toFixed(3)}) 0%, rgba(46,105,81,${(0.06 + t * 0.13).toFixed(3)}) 100%)`;
}

// ============================================================
//  S7 — "Bagaimana Kami Mengukur Dampak"
// ============================================================
function ImpactSection({ lang, Reveal, rootRef, onOpenToC, onOpenMethod }) {
  const L = (id, en) => lang === "en" ? en : id;
  const { Activity, Heart, Globe, ArrowRight, ArrowDown } = LucideReact;
  const flow = changeFlow(L);

  const measures = [
  {
    Icon: Activity, color: "var(--leaf)",
    title: L("Apa yang kami hasilkan", "What we produce"),
    body: L("Angka langsung dari platform: berapa perempuan masuk, berapa yang menyelesaikan diagnostik, berapa Jalur Karierku disimpan, berapa lamaran terkirim. Kami ukur setiap detik, otomatis.",
    "Numbers straight from the platform: how many women join, finish the diagnostic, save a Jalur Karierku, send an application. We measure it every second, automatically."),
    metric: { label: L("Angka platform", "Platform numbers"), caption: L("Tersedia real-time saat platform mulai beroperasi · Q4 2026", "Available in real time once the platform goes live · Q4 2026"), icon: "Activity" }
  },
  {
    Icon: Heart, color: "var(--clay)",
    title: L("Apa yang berubah dalam hidup perempuan", "What changes in women's lives"),
    body: L("Apakah dia memulai jalurnya? Apakah dia selesai kursusnya? Apakah dia dapat pekerjaan? Apakah penghasilannya naik? Kami tanyakan langsung kepadanya di +6 minggu, +12 minggu, +24 minggu, dan setahun setelahnya.",
    "Did she start her path? Did she finish her course? Did she get a job? Did her income rise? We ask her directly at +6 weeks, +12 weeks, +24 weeks, and a year later."),
    metric: { label: L("Perubahan hidup", "Life change"), caption: L("Hasil pertama tersedia setelah cohort pertama selesai 12 minggu · Q[X] 2026", "First results after the first cohort completes 12 weeks · Q[X] 2026"), icon: "Heart" }
  },
  {
    Icon: Globe, color: "var(--forest)",
    title: L("Apa yang berubah lebih luas", "What changes more broadly"),
    body: L("Apakah Srijau ikut menggerakkan target nasional 1,8 juta pekerjaan hijau? Apakah partisipasi kerja perempuan bergeser? Kami petakan kontribusi kami ke target Bappenas dan Tujuan Pembangunan Berkelanjutan PBB — sebagai tanggung jawab, bukan klaim besar.",
    "Is Srijau helping move the national target of 1.8 million green jobs? Is women's labor participation shifting? We map our contribution to the Bappenas targets and the UN Sustainable Development Goals — as responsibility, not a grand claim."),
    metric: { label: L("Dampak lebih luas", "Broader impact"), caption: L("Pemetaan diperbarui per kuartal · Pertama Q[X] 2026", "Mapping updated quarterly · First Q[X] 2026"), icon: "Globe" }
  }];


  const semaphore = [
  { c: SEMA.green, t: L("Pasti tidak akan tercapai", "Definitely wouldn't happen") },
  { c: SEMA.yellow, t: L("Mungkin tidak tercapai", "Probably wouldn't happen") },
  { c: SEMA.orange, t: L("Mungkin tetap tercapai", "Might happen anyway") },
  { c: SEMA.red, t: L("Pasti tetap tercapai", "Would happen anyway") }];


  const confidence = [
  { c: SEMA.yellow, t: L("Diisi sendiri", "Self-reported"),
    d: L("Kata pengguna sendiri. Cepat dan murah, tapi bisa salah ingat atau terlalu optimis.", "The user's own words. Fast and cheap, but memory can slip or lean optimistic."),
    level: L("cukup", "moderate") },
  { c: SEMA.green, t: L("Dikonfirmasi mitra", "Partner-confirmed"),
    d: L("Mitra kursus, sertifikator, atau perusahaan tempatnya diterima ikut mengonfirmasi. Ada pihak ketiga yang memverifikasi.", "A course partner, certifier, or hiring company confirms it too. A third party verifies."),
    level: L("tinggi", "high") },
  { c: SEMA.blue, t: L("Diperiksa pihak ketiga independen", "Independently audited"),
    d: L("Audit tahunan oleh lembaga independen. Rencana dimulai di tahun kedua, kerja sama dengan ILO Indonesia (organisasi PBB untuk dunia kerja).", "An annual audit by an independent body. Planned from year two, in partnership with ILO Indonesia (the UN agency for the world of work)."),
    level: L("sangat tinggi", "very high") }];


  return (
    <>
      {/* ===== Part 1 — Header ===== */}
      <section id="dampak" className="relative overflow-hidden" style={{ background: "var(--cream)" }}>
        <div className="blob" style={{ width: 380, height: 320, top: -100, right: -100, background: "radial-gradient(circle at 50% 50%, rgba(200,155,92,.30), transparent 70%)" }} />
        <div className="relative mx-auto px-5 pt-16 md:pt-24 pb-2" style={{ maxWidth: 1000, padding: "5px 20px 8px" }}>
          <Reveal root={rootRef}>
            <div className="text-center">
              <div className="eyebrow" style={{ color: "var(--sage)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", padding: "60px 0px 0px" }}>{L("Pengukuran dampak", "Impact measurement")}</div>
              <h2 className="font-display mt-3" style={{ fontSize: "clamp(28px,4vw,44px)", color: "var(--forest)", letterSpacing: "-.02em", lineHeight: 1.1, textWrap: "balance" }}>
                {L("Kami membangun sistem ukurnya ", "We built the measuring system ")}
                <em style={{ color: "var(--srijau-wine)" }}>{L("sebelum mengumpulkan datanya.", "before collecting the data.")}</em>
              </h2>
              <p className="mt-4 mx-auto" style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink)", maxWidth: 620 }}>
                {L("Karena angka yang jujur lebih berharga daripada angka yang besar — terutama untuk perempuan yang akan mempercayakan jalannya kepada kami.",
                "Because honest numbers are worth more than big numbers — especially for the women who will trust us with their path.")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Part 3 — Tiga Hal yang Kami Ukur — Terpisah ===== */}
      <section style={{ background: "var(--sand)" }}>
        <div className="mx-auto px-5 py-16 md:py-20" style={{ maxWidth: 1100, height: "75px", padding: "80px 20px" }}>
          <Reveal root={rootRef}>
            <h3 className="font-display text-center mx-auto" style={{ fontSize: "clamp(22px,3vw,32px)", color: "var(--forest)", letterSpacing: "-.01em", maxWidth: 760, lineHeight: 1.18, textWrap: "balance" }}>
              {L("Tiga hal yang kami ukur — terpisah.", "Three things we measure — kept separate.")}
            </h3>
            <p className="mt-3 text-center mx-auto serif-accent" style={{ fontSize: 19, color: "var(--srijau-wine)", maxWidth: 560 }}>
              {L("Banyak yang mencampur tiga hal ini menjadi satu angka besar. Kami menolak.",
              "Many blend these three into one big number. We refuse to.")}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {measures.map((m, i) =>
            <Reveal key={i} root={rootRef} delay={i * 90} className="h-full">
                <div className="card h-full flex flex-col p-5">
                  <div style={{ width: 46, height: 46, borderRadius: 14, background: "color-mix(in srgb, " + m.color + " 12%, transparent)", display: "grid", placeItems: "center" }}>
                    <m.Icon size={22} color={m.color} strokeWidth={1.8} />
                  </div>
                  <div className="font-display mt-3.5" style={{ fontSize: 18, color: "var(--forest)", lineHeight: 1.2 }}>{m.title}</div>
                  <p className="mt-2 text-[14.5px]" style={{ color: "var(--ink)", lineHeight: 1.55, flex: 1 }}>{m.body}</p>
                  <div className="mt-4">
                    <EmptyMetric label={m.metric.label} caption={m.metric.caption} icon={m.metric.icon} />
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ===== Part 6 — Kapan Data Pertama Tersedia ===== */}
      <section style={{ background: "var(--cream)" }}>
        <div className="mx-auto px-5 py-14 md:py-20" style={{ maxWidth: 920 }}>
          <Reveal root={rootRef}>
            <div className="card" style={{ borderLeft: "3px solid var(--clay)", background: "rgba(227,219,204,.5)", padding: "clamp(24px,4vw,36px)" }}>
              <div className="font-display" style={{ fontSize: "clamp(20px,2.6vw,26px)", color: "var(--forest)", lineHeight: 1.2, textWrap: "balance" }}>
                {L("Sistem siap. Cohort pertama dimulai Desember 2026.",
                "The system is ready. The first cohort begins December 2026.")}
              </div>
              <p className="mt-3" style={{ fontSize: 15.5, lineHeight: 1.6, color: "var(--ink)", maxWidth: 640 }}>
                {L("Hasil agregat pertama kami publikasikan di akhir Q4 2026. Sampai saat itu, yang bisa kami tunjukkan adalah sistemnya — bukan angkanya. Dan menurut kami, itu lebih jujur.",
                "We'll publish our first aggregate results at the end of Q[X] 2026. Until then, what we can show is the system — not the numbers. And we think that's more honest.")}
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button onClick={onOpenMethod} className="btn btn-leaf" style={{ fontSize: 14 }}>
                  {L("Baca cara kami mengukur lengkap", "Read our full measuring method")} <LucideReact.ArrowRight size={16} />
                </button>
                <button onClick={onOpenToC} className="btn btn-ghost" style={{ fontSize: 14 }}>
                  {L("Lihat jalan perubahan kami", "See our pathway of change")} <LucideReact.ArrowRight size={16} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </>);

}

// Single flow card (shared S7 + N17).
function FlowCard({ c, i, n, arrow, L, large = false }) {
  const { ArrowRight } = LucideReact;
  return (
    <div className="relative card h-full flex flex-col" style={{
      padding: large ? 20 : 16, background: flowBg(i, n), borderColor: "var(--mist)"
    }}>
      <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Tahap", "Stage")} {i + 1}</div>
      <div className="font-display mt-1.5" style={{ fontSize: large ? 18 : 16, color: "var(--forest)", lineHeight: 1.18 }}>{c.title}</div>
      {c.rows ?
      <div className="mt-2.5 flex flex-col gap-2.5 flex-1">
          {c.rows.map((r, j) =>
        <div key={j}>
              <div className="text-[11px]" style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>{r.t}</div>
              <div className="text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{r.d}</div>
            </div>
        )}
        </div> :

      <p className="mt-2 text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.45, flex: 1 }}>{c.body}</p>
      }
      {arrow &&
      <div style={{ position: "absolute", right: -15, top: "50%", transform: "translateY(-50%)", zIndex: 3, width: 24, height: 24, borderRadius: 999, background: "var(--cream)", border: "1px solid var(--mist)", display: "grid", placeItems: "center", boxShadow: "0 1px 4px rgba(26,22,18,.08)" }}>
          <ArrowRight size={13} color="var(--srijau-wine)" />
        </div>
      }
    </div>);

}

Object.assign(window, { EmptyMetric, ImpactSection, FlowCard, changeFlow, SEMA });

// ============================================================
//  N17 — "Jalan Perubahan Srijau" (theory of change, friendly)
// ============================================================
function TheoryOfChangeScreen({ onClose, onOpenMethod }) {
  const lang = useLang();
  const L = (id, en) => lang === "en" ? en : id;
  const flow = changeFlow(L);
  const [tpb, setTpb] = useState(null);

  const panels = [
  {
    title: L("Hal yang harus benar agar jalan ini bekerja", "What must be true for this path to work"),
    items: [
    L("Perempuan menemukan kami dan merasa aman untuk jujur tentang dirinya.", "Women find us and feel safe being honest about themselves."),
    L("Mitra kursus dan perusahaan benar-benar membuka pintu untuk pemula.", "Course and company partners truly open doors for newcomers."),
    L("Pekerjaan hijau memang tumbuh seperti yang ditargetkan nasional.", "Green jobs really do grow as the national target expects.")]

  },
  {
    title: L("Hal di luar kendali kami yang berpengaruh", "Things beyond our control that matter"),
    items: [
    L("Kecepatan transisi energi dan kebijakan pemerintah.", "The pace of the energy transition and government policy."),
    L("Kondisi ekonomi dan lapangan kerja secara umum.", "General economic conditions and the job market."),
    L("Dukungan keluarga dan lingkungan terhadap perempuan bekerja.", "Family and community support for women working.")]

  },
  {
    title: L("Yang kami waspadai dan rencana mengatasinya", "What we watch for, and our plan"),
    items: [
    L("Jalur yang tidak relevan → kami perbarui dari masukan pengguna tiap kuartal.", "Irrelevant paths → we refresh them from user feedback each quarter."),
    L("Perempuan berhenti di tengah jalan → mentor dan check-in rutin.", "Women dropping off midway → mentors and regular check-ins."),
    L("Klaim hasil yang berlebihan → satu pertanyaan jujur di setiap hasil.", "Overstated results → one honest question on every outcome.")]

  }];


  const tpbChips = [
  { code: "TPB 5.5", label: L("Perempuan punya peran setara di ekonomi", "Women hold an equal role in the economy") },
  { code: "TPB 8.5", label: L("Pekerjaan layak dan upah setara", "Decent work and equal pay") },
  { code: "TPB 8.6", label: L("Pemuda yang tidak menganggur dan terus belajar", "Youth in work and still learning") },
  { code: "TPB 13.3", label: L("Pendidikan untuk aksi iklim", "Education for climate action") }];


  return (
    <div className="scroll-area" style={{ position: "fixed", inset: 0, zIndex: 200, background: "var(--cream)", overflowY: "auto" }}>
      <DeepHeader title={L("Jalan Perubahan Srijau", "Srijau's Pathway of Change")} onClose={onClose} L={L} />

      <div className="mx-auto px-5 py-10 md:py-14" style={{ maxWidth: 1180 }}>
        <div className="text-center mx-auto" style={{ maxWidth: 720 }}>
          <div className="eyebrow" style={{ color: "var(--sage)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{L("Cara kami bekerja", "How we work")}</div>
          <h1 className="font-display mt-3" style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--forest)", letterSpacing: "-.02em", lineHeight: 1.1, textWrap: "balance" }}>
            {L("Dari hari pertama ", "From day one ")}<em className="serif-accent" style={{ color: "var(--srijau-wine)" }}>{L("sampai perubahan terlihat.", "until the change shows.")}</em>
          </h1>
        </div>

        {/* 5-stage diagram */}
        <div className="mt-10 hidden lg:grid items-stretch gap-2" style={{ gridTemplateColumns: "repeat(5, 1fr)" }}>
          {flow.map((c, i) =>
          <FlowCard key={i} c={c} i={i} n={flow.length} arrow={i < flow.length - 1} L={L} large />
          )}
        </div>
        <div className="mt-8 flex flex-col gap-3 lg:hidden">
          {flow.map((c, i) =>
          <div key={i}>
              <FlowCard c={c} i={i} n={flow.length} arrow={false} L={L} large />
              {i < flow.length - 1 && <div className="flex justify-center py-1.5"><LucideReact.ArrowDown size={18} color="var(--sage)" /></div>}
            </div>
          )}
        </div>

        {/* assumptions / external / risks */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {panels.map((p, i) =>
          <div key={i} className="card p-5 h-full">
              <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>{p.title}</div>
              <div className="mt-3 flex flex-col gap-2.5">
                {p.items.map((it, j) =>
              <div key={j} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--srijau-wine)", flexShrink: 0, marginTop: 7 }} />
                    {it}
                  </div>
              )}
              </div>
            </div>
          )}
        </div>

        {/* TPB strip */}
        <div className="mt-12">
          <div className="text-[11px] uppercase tracking-wider text-center mb-4" style={{ color: "var(--sage)", fontWeight: 700 }}>
            {L("Selaras dengan Tujuan Pembangunan Berkelanjutan PBB (TPB)", "Aligned with the UN Sustainable Development Goals (SDGs)")}
          </div>
          <div className="flex flex-wrap items-stretch justify-center gap-3">
            {tpbChips.map((c, i) => {
              const open = tpb === i;
              return (
                <button key={i} onClick={() => setTpb(open ? null : i)} className="card text-left" style={{
                  padding: "12px 16px", maxWidth: 260,
                  borderColor: open ? "var(--srijau-wine-soft)" : "var(--mist)", borderWidth: open ? 2 : 1
                }}>
                  <div className="font-display" style={{ fontSize: 16, color: "var(--srijau-wine)" }}>{c.code}</div>
                  {open && <div className="mt-1.5 text-[13px] anim-fade-up" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{c.label}</div>}
                  {!open && <div className="text-[11px]" style={{ color: "var(--sage)" }}>{L("ketuk untuk lihat", "tap to view")}</div>}
                </button>);

            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button onClick={onOpenMethod} className="btn btn-leaf" style={{ fontSize: 14 }}>
            {L("Baca cara kami mengukur lengkap", "Read our full measuring method")} <LucideReact.ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>);

}

// ============================================================
//  N19 — "Metodologi Lengkap" (deeper, slightly technical OK)
// ============================================================
function MethodologyScreen({ onClose }) {
  const lang = useLang();
  const L = (id, en) => lang === "en" ? en : id;
  const { Check, AlertTriangle, Download } = LucideReact;

  const layers = [
  { c: SEMA.green, t: L("Apa yang kami hasilkan", "What we produce"),
    d: L("Diukur otomatis dari platform setiap saat (data penggunaan langsung).", "Measured automatically from the platform at all times (direct usage data).") },
  { c: SEMA.yellow, t: L("Yang berubah dalam hidup", "What changes in life"),
    d: L("Ditanyakan langsung ke pengguna di 6, 12, 24 minggu, dan setahun (jawaban pengguna sendiri / self-reported).", "Asked directly to the user at 6, 12, 24 weeks, and one year (the user's own answers / self-reported).") },
  { c: SEMA.blue, t: L("Yang berubah lebih luas", "What changes more broadly"),
    d: L("Dipetakan ke target Bappenas dan TPB PBB; diperketat lewat data nasional dan audit (kontribusi, bukan klaim sebab-akibat).", "Mapped to Bappenas targets and the UN SDGs; tightened via national data and audits (contribution, not a causal claim).") }];


  const limits = [
  L("Jumlah responden di tahun pertama akan kecil — kami akan melaporkan apa adanya.", "Respondent counts in year one will be small — we'll report them as they are."),
  L("Jawaban pengguna sendiri bisa terlalu optimis — kami akan cek silang dengan mitra di tahun kedua.", "Self-reported answers can lean optimistic — we'll cross-check with partners in year two."),
  L("Belum ada perbandingan dengan kelompok serupa di tahun pertama — kami tidak akan mengklaim sebab-akibat yang ketat.", "No comparison group in year one — we won't make strict causal claims."),
  L("Penghasilan masih dari jawaban pengguna sendiri — kami akan minta verifikasi slip lewat mitra perusahaan di tahun kedua.", "Income is still self-reported — we'll request payslip verification via company partners in year two."),
  L("Klaim dampak lebih luas masih perkiraan, bukan studi langsung — studi ilmiah perbandingan direncanakan tahun ketiga.", "Broader-impact claims are still estimates, not direct studies — a scientific comparison study is planned for year three.")];


  const roadmap = [
  { y: L("Y1 (sekarang)", "Y1 (now)"), d: L("Pengukuran dasar: jawaban pengguna sendiri + konfirmasi mitra. Sistem real-time aktif. Cohort pertama.", "Baseline: self-reported + partner confirmation. Real-time system live. First cohort.") },
  { y: "Y2", d: L("Perbandingan dengan kelompok serupa lewat data ketenagakerjaan nasional dari BPS. Audit internal tiap kuartal. Verifikasi penghasilan lewat mitra perusahaan.", "Comparison with similar groups via national BPS labor data. Quarterly internal audits. Income verification via company partners.") },
  { y: "Y3", d: L("Audit tahunan oleh lembaga independen (rencana: KPMG Impact atau ILO Indonesia). Studi retensi 12 bulan.", "Annual audit by an independent body (planned: KPMG Impact or ILO Indonesia). 12-month retention study.") },
  { y: "Y5", d: L("Studi perbandingan ilmiah penuh bersama universitas (rencana: Atma Jaya / SBM ITB / LPEM UI).", "Full scientific comparison study with a university (planned: Atma Jaya / SBM ITB / LPEM UI).") }];


  const promises = [
  L("Laporan dampak tahunan dipublikasikan terbuka — termasuk data anonim yang bisa diaudit publik.", "An annual impact report published openly — including anonymized data the public can audit."),
  L("Angka yang turun atau anomali tidak akan kami sembunyikan.", "Numbers that drop, or anomalies, won't be hidden."),
  L("Sumber data eksternal (BPS, Bappenas, ILO) selalu kami cantumkan.", "External data sources (BPS, Bappenas, ILO) are always cited."),
  L("Perubahan cara kami mengukur akan diumumkan dengan jelas — tidak ada perubahan diam-diam.", "Changes to how we measure will be announced clearly — no silent changes.")];


  const SectionTitle = ({ n, children }) =>
  <div className="flex items-center gap-3 mb-4">
      <div className="font-display" style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(123,45,63,.09)", color: "var(--srijau-wine)", display: "grid", placeItems: "center", fontSize: 15, flexShrink: 0 }}>{n}</div>
      <h2 className="font-display" style={{ fontSize: "clamp(20px,2.6vw,26px)", color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.15 }}>{children}</h2>
    </div>;


  // Print to PDF — temporarily hide the long landing page so the methodology
  // flows across pages complete (nothing clipped by the fixed/scroll overlay).
  function downloadPdf() {
    document.body.classList.add("print-method");
    const cleanup = () => {
      document.body.classList.remove("print-method");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    // give the class a tick to apply before the print dialog snapshots layout
    setTimeout(() => window.print(), 60);
  }

  return (
    <div className="scroll-area print-region" style={{ position: "fixed", inset: 0, zIndex: 210, background: "var(--cream)", overflowY: "auto" }}>
      <DeepHeader title={L("Cara Kami Mengukur — Lengkap", "How We Measure — In Full")} onClose={onClose} L={L} />

      <div className="mx-auto px-5 py-10 md:py-14" style={{ maxWidth: 820 }}>
        {/* print-only document title */}
        <div className="print-only" style={{ display: "none", marginBottom: 24 }}>
          <div className="font-display" style={{ fontSize: 26, color: "var(--forest)" }}>Srijau — {L("Kerangka Pengukuran Dampak", "Impact Measurement Framework")}</div>
          <div className="serif-accent" style={{ fontSize: 16, color: "var(--srijau-wine)" }}>{L("Cara kami mengukur — lengkap", "How we measure — in full")}</div>
        </div>
        {/* 1 */}
        <SectionTitle n="1">{L("Bagaimana kami mengukur", "How we measure")}</SectionTitle>
        <div className="flex flex-col gap-3">
          {layers.map((l, i) =>
          <div key={i} className="card p-4 flex items-start gap-3">
              <span style={{ width: 13, height: 13, borderRadius: 999, background: l.c, flexShrink: 0, marginTop: 4 }} />
              <div>
                <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>{l.t}</div>
                <p className="mt-1 text-[14px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>{l.d}</p>
              </div>
            </div>
          )}
        </div>

        {/* 2 — limits (strongest point) */}
        <div className="mt-12">
          <SectionTitle n="2">{L("Batasan yang sudah kami akui sejak awal", "Limits we admitted from the start")}</SectionTitle>
          <div className="card p-5" style={{ background: "var(--gold-soft)", borderColor: "var(--gold)" }}>
            <div className="flex items-start gap-2.5">
              <AlertTriangle size={18} color="#5b3f15" style={{ flexShrink: 0, marginTop: 2 }} />
              <p className="serif-accent" style={{ fontSize: 18, color: "#5b3f15", lineHeight: 1.4 }}>
                {L("Kami tulis batasan ini sebelum mengumpulkan satu pun data — supaya tidak ada godaan menyembunyikannya nanti.",
                "We wrote these limits before collecting a single data point — so there's no temptation to hide them later.")}
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              {limits.map((l, i) =>
              <div key={i} className="flex items-start gap-2.5 text-[14px]" style={{ color: "#4a3512", lineHeight: 1.5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "#5b3f15", flexShrink: 0, marginTop: 7 }} />
                  {l}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 — roadmap */}
        <div className="mt-12">
          <SectionTitle n="3">{L("Rencana memperketat cara kami mengukur", "Our plan to tighten how we measure")}</SectionTitle>
          <div className="card overflow-hidden" style={{ padding: 0 }}>
            {roadmap.map((r, i) =>
            <div key={i} className="flex items-start gap-4 p-4" style={{ borderBottom: i < roadmap.length - 1 ? "1px solid var(--mist)" : "none", background: i % 2 ? "rgba(241,234,224,.4)" : "transparent" }}>
                <div className="font-display" style={{ fontSize: 15, color: "var(--srijau-wine)", width: 92, flexShrink: 0 }}>{r.y}</div>
                <div className="text-[14px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>{r.d}</div>
              </div>
            )}
          </div>
        </div>

        {/* 4 — transparency promise */}
        <div className="mt-12">
          <SectionTitle n="4">{L("Janji transparansi kami", "Our transparency promise")}</SectionTitle>
          <div className="flex flex-col gap-2.5">
            {promises.map((p, i) =>
            <div key={i} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>
                <div style={{ width: 22, height: 22, borderRadius: 999, background: "rgba(46,105,81,.14)", display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1 }}>
                  <Check size={13} color="var(--srijau-forest)" strokeWidth={3} />
                </div>
                {p}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 text-center no-print" style={{ borderTop: "1px solid var(--mist)" }}>
          <button onClick={downloadPdf} className="btn btn-leaf" style={{ fontSize: 14 }}>
            <Download size={16} /> {L("Unduh kerangka pengukuran (PDF)", "Download the measurement framework (PDF)")}
          </button>
          <div className="mt-3 text-[12px]" style={{ color: "var(--sage)" }}>
            {L("Sumber: BPS, Bappenas, ILO. Diperbarui per kuartal.", "Sources: BPS, Bappenas, ILO. Updated quarterly.")}
          </div>
        </div>
        {/* print footer — sources line that DOES print */}
        <div className="print-only mt-10 pt-6" style={{ display: "none", borderTop: "1px solid var(--mist)" }}>
          <div className="text-[12px]" style={{ color: "var(--sage)" }}>
            {L("Sumber: BPS, Bappenas, ILO. Diperbarui per kuartal. © 2026 Srijau.", "Sources: BPS, Bappenas, ILO. Updated quarterly. © 2026 Srijau.")}
          </div>
        </div>
      </div>
    </div>);

}

// Shared header for the deep-dive overlays (full-width, sticky, back button).
function DeepHeader({ title, onClose, L }) {
  const { ArrowLeft } = LucideReact;
  return (
    <header className="sticky top-0 z-10 no-print" style={{ background: "rgba(250,246,240,.92)", backdropFilter: "blur(14px) saturate(150%)", borderBottom: "1px solid var(--mist)" }}>
      <div className="mx-auto px-5 py-3 flex items-center gap-3" style={{ maxWidth: 1180 }}>
        <button onClick={onClose} className="flex items-center gap-1.5 text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>
          <ArrowLeft size={18} /> {L("Kembali", "Back")}
        </button>
        <div style={{ width: 1, height: 18, background: "var(--mist-light)" }} />
        <div className="font-display" style={{ fontSize: 15, color: "var(--forest)" }}>{title}</div>
      </div>
    </header>);

}

Object.assign(window, { TheoryOfChangeScreen, MethodologyScreen, DeepHeader });

// ============================================================
//  v9 — /cara-pengukuran-dampak (footer methodology page)
//  Credentials for the skeptical. NO mock numbers — every tile is EmptyMetric.
// ============================================================
function CaraPengukuranScreen({ onClose }) {
  const lang = useLang();
  const L = (id, en) => lang === "en" ? en : id;
  const { Eye, UserPlus, Activity, Trophy, ArrowRight } = LucideReact;

  const toc = [
    { Icon: Eye, t: L("Awareness", "Awareness"), d: L("Berapa perempuan tahu tentang green career.", "How many women learn about green careers.") },
    { Icon: UserPlus, t: L("Activation", "Activation"), d: L("Berapa yang mengisi Jalur Karierku.", "How many fill in their Jalur Karierku.") },
    { Icon: Activity, t: L("Action", "Action"), d: L("Berapa yang ikut kursus, lamar, atau dapat mentor.", "How many take a course, apply, or get a mentor.") },
    { Icon: Trophy, t: L("Outcome", "Outcome"), d: L("Berapa yang dapat pekerjaan, sertifikasi, atau bisnis baru.", "How many land a job, certification, or new business.") },
  ];

  const levels = [
    { c: SEMA.yellow, code: "🟡 L1", t: L("Diisi sendiri", "Self-reported"), d: L("Data yang user catat sendiri di Srijau. Akan ditampilkan dengan label jujur.", "Data the user records themselves in Srijau. Shown with an honest label.") },
    { c: SEMA.green, code: "🟢 L2", t: L("Dikonfirmasi mitra", "Partner-confirmed"), d: L("Data yang divalidasi oleh mitra (perusahaan, kursus, sertifikasi resmi). Lebih kuat dari self-report.", "Data validated by partners (companies, courses, official certifications). Stronger than self-report.") },
    { c: SEMA.blue, code: "🔵 L3", t: L("Audit pihak ketiga", "Third-party audit"), d: L("Untuk klaim besar yang butuh konfirmasi independen (mis. data outcome pekerjaan). Diterapkan setelah pilot Q3 2026.", "For big claims needing independent confirmation (e.g. job-outcome data). Applied after the Q3 2026 pilot.") },
  ];

  const Eyebrow = ({ children }) => (
    <div className="eyebrow" style={{ color: "var(--sage)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{children}</div>
  );
  const SectionTitle = ({ children }) => (
    <h2 className="font-display" style={{ fontSize: "clamp(20px,2.6vw,26px)", color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.15 }}>{children}</h2>
  );

  return (
    <div className="scroll-area" style={{ position: "fixed", inset: 0, zIndex: 210, background: "var(--cream)", overflowY: "auto" }}>
      <DeepHeader title={L("Cara Kami Mengukur Dampak", "How We Measure Impact")} onClose={onClose} L={L} />

      <div className="mx-auto px-5 py-10 md:py-14" style={{ maxWidth: 820 }}>
        {/* Header */}
        <Eyebrow>{L("Metodologi", "Methodology")}</Eyebrow>
        <h1 className="font-display mt-3" style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--forest)", letterSpacing: "-.02em", lineHeight: 1.1, textWrap: "balance" }}>
          {L("Bagaimana kami mengukur dampak", "How we measure impact")}
        </h1>
        <div className="mt-3 text-[12px] flex items-center gap-2" style={{ color: "var(--sage)" }}>
          <span>⏱ {L("3 menit baca", "3 min read")}</span><span>·</span><span>📅 {L("Diperbarui Mei 2026", "Updated May 2026")}</span>
        </div>
        <p className="mt-4" style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink)", maxWidth: 620 }}>
          {L("Halaman ini ada untuk transparansi. Setiap angka yang akan kami publikasi punya metodologi yang bisa kamu audit.", "This page exists for transparency. Every number we'll publish has a methodology you can audit.")}
        </p>

        {/* Section 1 — Theory of Change */}
        <div className="mt-12">
          <SectionTitle>{L("Yang akan kami ukur", "What we'll measure")}</SectionTitle>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {toc.map((s, i) => (
              <div key={i} className="card p-5 flex items-start gap-3">
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(46,105,81,.10)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <s.Icon size={20} color="var(--srijau-forest)" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px]" style={{ color: "var(--sage)", fontWeight: 700 }}>{i + 1}</span>
                    <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>{s.t}</div>
                  </div>
                  <p className="mt-1 text-[13.5px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2 — verification levels */}
        <div className="mt-12">
          <SectionTitle>{L("Tiga tingkat verifikasi", "Three verification levels")}</SectionTitle>
          <div className="mt-5 flex flex-col gap-3">
            {levels.map((l, i) => (
              <div key={i} className="card p-4 flex items-start gap-3">
                <span style={{ width: 13, height: 13, borderRadius: 999, background: l.c, flexShrink: 0, marginTop: 5 }} />
                <div>
                  <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>{l.code} — {l.t}</div>
                  <p className="mt-1 text-[14px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>{l.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3 — current status (EmptyMetric only) */}
        <div className="mt-12">
          <SectionTitle>{L("Status pengukuran saat ini", "Current measurement status")}</SectionTitle>
          <div className="mt-5">
            <EmptyMetric
              label={L("Data dampak", "Impact data")}
              caption={L("Akan tersedia setelah pilot Q3 2026. Sebelum itu, semua angka yang kami publikasi adalah data riset (25 calon pengguna survei pre-pilot Mei 2026), BUKAN klaim outcome.", "Available after the Q3 2026 pilot. Until then, every number we publish is research data (25 prospective users, pre-pilot survey May 2026), NOT an outcome claim.")}
              icon="Hourglass"
            />
          </div>
        </div>

        {/* Section 4 — transparency commitment */}
        <div className="mt-12">
          <SectionTitle>{L("Komitmen transparansi", "Transparency commitment")}</SectionTitle>
          <p className="mt-4 serif-accent" style={{ fontSize: 18, color: "var(--srijau-wine)", lineHeight: 1.5, textWrap: "pretty" }}>
            {L("Setiap data dampak yang kami publikasi akan menyertakan: tingkat verifikasi (🟡/🟢/🔵), periode pengumpulan, ukuran sampel, dan disclaimer kalau ada bias yang kami sadari. Kami berkomitmen mempublikasi data lengkap di halaman ini setiap kuartal — termasuk yang kurang menggembirakan. Akuntabilitas dimulai dari sini.", "Every impact figure we publish will include: verification level (🟡/🟢/🔵), collection period, sample size, and a disclaimer for any bias we're aware of. We commit to publishing full data on this page every quarter — including the discouraging parts. Accountability starts here.")}
          </p>
        </div>

        {/* Closing */}
        <div className="mt-12 pt-8 text-center" style={{ borderTop: "1px solid var(--mist)" }}>
          <button onClick={onClose} className="btn btn-ghost" style={{ fontSize: 14 }}>← {L("Kembali ke beranda", "Back to home")}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CaraPengukuranScreen });