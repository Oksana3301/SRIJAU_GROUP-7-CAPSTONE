// landing.jsx — Srijau public landing page (10-section conversion long-scroll).
// Rendered full-width (not inside the phone frame). Responsive: single-column
// mobile long-scroll, multi-column ≥768px. Every primary CTA enters the app.

// Scroll-reveal wrapper (IntersectionObserver within the landing scroll root).
function Reveal({ children, root, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {if (e.isIntersecting) {setShown(true);io.disconnect();}}),
      { root: root || null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [root]);
  return (
    <div ref={ref} className={className} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? "none" : "translateY(20px)",
      transition: `opacity .5s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .5s cubic-bezier(.22,1,.36,1) ${delay}ms`
    }}>{children}</div>);

}

function LandingPage({ onDiagnostic, onStory, onExpert, onChooseTier, onEnterHome, onMasuk, onOpenFullSurvey, onOpenMentorApply, onRouterCari, onRouterKomunitas, onOpenBidang }) {
  const lang = useLang();
  const L = (id, en) => lang === "en" ? en : id;
  const { Compass, FileText, Link2, HandHeart, Check, ChevronDown, Menu, X,
    ShieldCheck, ArrowRight, Phone, MessageCircle, Instagram, Youtube,
    Sparkles, Lock, UserRound, Award, Sprout, Search, BookOpen, Target, Users } = LucideReact;

  const rootRef = useRef(null);
  const isMobile = useIsMobile();
  const [solid, setSolid] = useState(false);
  const [showBottom, setShowBottom] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [tocOpen, setTocOpen] = useState(false); // N17 Jalan Perubahan
  const [methodOpen, setMethodOpen] = useState(false); // N19 Metodologi
  const [caraOpen, setCaraOpen] = useState(false); // v9 — /cara-pengukuran-dampak
  const [ecoOpen, setEcoOpen] = useState(false); // EcoPulse learn-more

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onScroll = () => {setSolid(el.scrollTop > 80);setShowBottom(el.scrollTop > 520);};
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id) {
    setMenuOpen(false);
    const el = rootRef.current?.querySelector(`#${id}`);
    if (el && rootRef.current) rootRef.current.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  }

  const navItems = [
  { id: "misi", label: L("Misi", "Mission") },
  { id: "cara", label: L("Kapabilitas", "How") },
  { id: "belajar", label: L("Bidang", "Fields") },
  { id: "profil", label: L("Riset", "Research") },
  { id: "pakar", label: L("Pakar", "Experts") },
  { id: "harga", label: L("Harga", "Pricing") },
  { id: "faq", label: "FAQ" }];


  const stories = [
  { s: STORIES.find((x) => x.id === "dewi"), tier: "Gratis", enTier: "Free", blurb: L("“Saya bingung mau ke mana setelah lulus.”", "“I didn't know where to go after graduating.”"), role: L("Koordinator Proyek Surya", "Solar Project Coordinator"), emoji: "🎓" },
  { s: STORIES.find((x) => x.id === "sari"), tier: "Pemula", enTier: "Starter", blurb: L("“Saya tidak mau mulai dari nol.”", "“I didn't want to start from zero.”"), role: L("Analis ESG", "ESG Analyst"), emoji: "💼" },
  { s: STORIES.find((x) => x.id === "lestari"), tier: "Akselerasi", enTier: "Accelerate", blurb: L("“Industri saya hilang. Saya butuh cepat pindah.”", "“My industry vanished. I needed to move fast.”"), role: L("Teknisi O&M Surya", "Solar O&M Technician"), emoji: "⚒️" },
  { s: STORIES.find((x) => x.id === "rina"), tier: "Profesional", enTier: "Pro", blurb: L("“Saya butuh fleksibel, dan saya butuh teman.”", "“I needed flexibility, and I needed allies.”"), role: L("Analis Green Finance (Remote)", "Green Finance Analyst (Remote)"), emoji: "🏡" },
  { s: STORIES.find((x) => x.id === "yanti"), tier: "Gratis", enTier: "Free", blurb: L("“Umur 44, saya pikir sudah terlambat.”", "“At 44, I thought it was too late.”"), role: L("Konsultan Keberlanjutan UMKM", "SME Sustainability Consultant"), emoji: "🌾" }];


  const caps = [
  { Icon: Compass, t: L("Diagnostik 90 detik", "90-second diagnostic"), d: L("7 pertanyaan, satu jalur karier yang dipersonalisasi.", "7 questions, one personalized career path.") },
  { Icon: FileText, t: L("Jalur Karierku", "Jalur Karierku"), d: L("Kamu sudah punya apa, kamu perlu apa, satu langkah berikutnya.", "What you have, what you need, your one next step.") },
  { Icon: Link2, t: L("Matchmaking transparan", "Transparent matchmaking"), d: L("Lowongan & kursus yang cocok. Lengkap dengan alasan kenapa.", "Jobs & courses that fit — with the reasons why.") },
  { Icon: HandHeart, t: L("Mentor + Validasi", "Mentor + Validation"), d: L("Dampingan manusia dan outcome yang diverifikasi nyata.", "Human support and real, verified outcomes.") },
  { Icon: Award, t: L("Raport & Mentor", "Report & Mentors"), d: L("Tunjukkan pertumbuhanmu, dapat mentor yang cocok.", "Show your growth, find the right mentor.") },
  { Icon: Sprout, t: "EcoPulse", accent: "var(--srijau-forest)", accentBg: "rgba(46,105,81,.10)", d: L("Laporkan masalah lingkungan & catat aksimu — kontribusi daerah masuk ke Raport. Khusus tier Profesional.", "Report environmental issues & log your actions — regional impact into your Report. Pro tier.") }];


  const testimonials = [
  { q: L("“Sebelum Srijau, saya browsing 3 portal kerja tiap pagi tanpa tahu apa yang saya cari. Jalur Karierku bilang Green Finance, dan saya mulai sertifikasi GreenSkills minggu depan.”", "“Before Srijau I browsed 3 job portals every morning without knowing what I was looking for. Jalur Karierku said Green Finance, and I start a GreenSkills certification next week.”"), who: "Lestari, 29, Muara Enim", meta: L("🌱 Beta tester · Bergabung Mei 2026", "🌱 Beta tester · Joined May 2026") },
  { q: L("“Saya belum yakin 100%, tapi paling tidak sekarang ada arah. Diagnostiknya bikin saya berhenti menebak-nebak.”", "“I'm not 100% sure yet, but at least there's a direction now. The diagnostic made me stop guessing.”"), who: "Wulan, 34, Cilacap", meta: L("🌱 Beta tester · Bergabung Mei 2026", "🌱 Beta tester · Joined May 2026") },
  { q: L("“Saya pikir umur 41 sudah telat. Halaman bidang ESG bilang pengalaman saya justru aset. Saya daftar kelas dasar bulan ini.”", "“I thought 41 was too late. The ESG field page said my experience is an asset. I'm enrolling in a foundation class this month.”"), who: "Endah, 41, Klaten", meta: L("🌱 Beta tester · Bergabung Mei 2026", "🌱 Beta tester · Joined May 2026") }];


  const partners = ["\n", "\n", "\n", "\n", "\n", "\n", "\n", "\n"];

  const faqs = [
  { q: L("Apakah karier hijau cocok untuk saya?", "Is a green career right for me?"),
    a: L("Mungkin lebih cocok dari yang kamu kira. Ada jalur untuk latar sains, non-sains, profesional, ibu, dan wirausaha. Coba diagnostik 90 detik untuk tahu jalurmu — gratis.", "Probably more than you think. There are paths for science, non-science, professionals, mothers, and entrepreneurs. Try the 90-second diagnostic to find yours — free.") },
  { q: L("Berapa lama dari nol sampai dapat outcome?", "How long from zero to an outcome?"),
    a: L("Bervariasi: kursus pendek 6 minggu, sertifikasi 8 minggu, transisi pekerjaan biasanya 3–6 bulan. Tier Profesional punya garansi 90 hari.", "It varies: 6-week short courses, 8-week certifications, job transitions usually 3–6 months. The Pro tier has a 90-day guarantee.") },
  { q: L("Apakah saya butuh latar teknis atau sains?", "Do I need a technical or science background?"),
    a: L("Tidak harus. Banyak peran (ESG, green finance, sustainability comms, bisnis sirkular) cocok untuk latar non-teknis.", "Not necessarily. Many roles (ESG, green finance, sustainability comms, circular business) suit non-technical backgrounds.") },
  { q: L("Apa bedanya yang gratis dan berbayar?", "What's the difference between free and paid?"),
    a: L("Gratis: diagnostik, Jalur Karierku, telusur lowongan, dan check-in outcome. Berbayar: review CV, kelas mikro, mentor, matchmaking aktif, warm intro ke employer, dan garansi outcome.", "Free: diagnostic, Jalur Karierku, job browsing, and outcome check-in. Paid: CV review, micro-courses, mentors, active matchmaking, warm intros to employers, and an outcome guarantee.") },
  { q: L("Bagaimana cara membatalkan langganan?", "How do I cancel my subscription?"),
    a: L("Satu klik di halaman Akun. Tanpa pertanyaan, tanpa biaya keluar. Akses gratis tetap bersamamu.", "One click on the Account page. No questions, no exit fees. Your free access stays with you.") },
  { q: L("Bagaimana outcome diverifikasi?", "How are outcomes verified?"),
    a: L("Untuk tier berbayar, outcome dikonfirmasi oleh partner — institusi kursus, sertifikator, atau employer. Kamu mendapat Sertifikat Hasil Srijau yang bisa diunduh.", "For paid tiers, outcomes are confirmed by partners — course institutions, certifiers, or employers. You get a downloadable Srijau Certificate of Outcome.") }];


  const PRIMARY = L("Cek kesiapan kariermu", "Check your readiness");

  // Shared card renderers — reused by both the desktop grid and the mobile
  // swipe carousel so the two stay identical.
  const StoryMini = (it) =>
  <button onClick={() => onStory(it.s)} className="card w-full text-left p-5 h-full flex flex-col anim-card" style={{ position: "relative", overflow: "hidden" }}>
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 28 }}>{it.emoji}</span>
        <span className="pill pill-gold" style={{ fontSize: 10 }}>{L("Tier", "Tier")} {lang === "en" ? it.enTier : it.tier}</span>
      </div>
      <div className="font-display mt-3" style={{ fontSize: 19, color: "var(--forest)" }}>{it.s.name}, {it.s.age} — {it.s.city}</div>
      <div className="serif-accent mt-1.5" style={{ fontSize: 18, color: "var(--srijau-wine)", lineHeight: 1.3 }}>{it.blurb}</div>
      <div className="mt-3 flex items-center gap-1.5 text-sm" style={{ color: "var(--leaf)", fontWeight: 600 }}>
        → {it.role} <ChevronDown size={14} style={{ transform: "rotate(-90deg)" }} />
      </div>
    </button>;


  const ExpertMini = (e) => {
    const role = trL(e.role, lang);
    const field = trL(e.field, lang);
    const hook = trL(e.hook, lang);
    return (
      <button onClick={() => onExpert(e)} className="card w-full text-left h-full flex flex-col overflow-hidden anim-card" style={{ padding: 0 }}>
        <div className="relative px-5 pt-5 pb-4 flex items-center gap-3.5" style={{ background: e.bg }}>
          <div className="grain" style={{ position: "absolute", inset: 0 }} />
          <div className="relative" style={{ width: 58, height: 58, borderRadius: 18, flexShrink: 0, background: "rgba(255,254,250,.16)", border: "1.5px solid rgba(255,254,250,.55)", display: "grid", placeItems: "center" }}>
            <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 30, lineHeight: 1 }}>{e.initials}</span>
          </div>
          <div className="relative" style={{ minWidth: 0 }}>
            <div className="text-[10px] uppercase tracking-wider flex items-center gap-1" style={{ color: "rgba(255,254,250,.82)", fontWeight: 700 }}>
              <Sparkles size={11} /> {L("Expert Share", "Expert Share")}
            </div>
            <div className="font-display" style={{ fontSize: 20, color: "var(--ivory)", lineHeight: 1.15 }}>{e.name}</div>
            <div className="text-[12.5px]" style={{ color: "rgba(255,254,250,.88)", lineHeight: 1.3 }}>{role} · {e.org}</div>
          </div>
        </div>
        <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
          <span className="pill pill-leaf" style={{ fontSize: 10, alignSelf: "flex-start" }}><StoryIcon name={e.icon} size={12} color="var(--srijau-forest)" /> {field}</span>
          <div className="serif-accent mt-2.5" style={{ fontSize: 19, lineHeight: 1.32, color: "var(--srijau-wine)", textWrap: "pretty", flex: 1 }}>“{hook}”</div>
          <div className="mt-3 flex items-center gap-1.5 text-sm" style={{ color: "var(--leaf)", fontWeight: 600 }}>
            {L("Baca wawancara", "Read the interview")} <ChevronDown size={14} style={{ transform: "rotate(-90deg)" }} />
          </div>
        </div>
      </button>);

  };

  return (
    <>
    <div ref={rootRef} className="scroll-area landing-scroll" style={{ height: "100%", background: "var(--cream)", position: "relative" }}>
      {/* Touchpoint C — exit-intent banner (desktop only, once per session) */}
      <ExitIntent onOpen={onOpenFullSurvey} />
      {/* ============ STICKY HEADER ============ */}
      <header className="sticky top-0 z-50" style={{
          background: solid ? "rgba(250,246,240,.88)" : "transparent",
          backdropFilter: solid ? "blur(16px) saturate(150%)" : "none",
          borderBottom: solid ? "1px solid var(--mist)" : "1px solid transparent",
          transition: "background .3s ease, border-color .3s ease"
        }}>
        <div className="mx-auto flex items-center justify-between px-5 py-3" style={{ maxWidth: 1180 }}>
          <button onClick={() => goTo("hero")} className="flex items-center gap-2">
            <div style={{ width: 30, height: 30, borderRadius: 9, background: "var(--gradient-srijau)", display: "grid", placeItems: "center" }}>
              <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 17 }}>S</span>
            </div>
            <span className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>Srijau</span>
          </button>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((n) =>
              <button key={n.id} onClick={() => goTo(n.id)} className="text-sm" style={{ color: "var(--ink)", fontWeight: 500 }}>{n.label}</button>
              )}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={onMasuk} className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>{L("Masuk", "Sign in")}</button>
            <button onClick={onDiagnostic} className="btn btn-gold" style={{ padding: "9px 16px", fontSize: 14 }}>{L("Mulai gratis", "Start free")}</button>
          </div>
          <button onClick={() => setMenuOpen((m) => !m)} className="md:hidden p-1" style={{ color: "var(--forest)" }}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen &&
          <div className="md:hidden px-5 pb-4 flex flex-col gap-1 anim-fade-up" style={{ background: "rgba(250,246,240,.97)", backdropFilter: "blur(12px)" }}>
            {navItems.map((n) =>
            <button key={n.id} onClick={() => goTo(n.id)} className="text-left py-2.5 text-sm" style={{ color: "var(--ink)", fontWeight: 600, borderBottom: "1px solid var(--mist)" }}>{n.label}</button>
            )}
            <button onClick={onDiagnostic} className="btn btn-gold mt-3">{L("Mulai gratis", "Start free")}</button>
          </div>
          }
      </header>

      {/* ============ S1 HERO ============ */}
      <section id="hero" className="relative overflow-hidden">
        <div className="blob" style={{ width: 420, height: 360, top: -120, right: -120, background: "radial-gradient(circle at 40% 40%, rgba(123,45,63,.22), transparent 70%)" }} />
        <div className="blob" style={{ width: 360, height: 300, top: 60, left: -140, background: "radial-gradient(circle at 60% 50%, rgba(46,105,81,.22), transparent 70%)" }} />
        <div className="blob grain" style={{ width: 320, height: 280, top: 120, right: 40, background: "radial-gradient(circle at 50% 50%, rgba(200,155,92,.26), transparent 70%)" }} />

        <div className="relative mx-auto px-5 pt-16 pb-12 md:pt-24 md:pb-20 grid md:grid-cols-2 gap-10 items-center" style={{ maxWidth: 1180 }}>
          <div>
            <span className="pill pill-leaf" style={{ fontSize: 11 }}><Sparkles size={12} /> {L("Untuk perempuan Indonesia", "For Indonesian women")}</span>
            <h1 className="font-display mt-4" style={{ fontSize: "clamp(38px, 6vw, 60px)", lineHeight: 1.02, color: "var(--forest)", letterSpacing: "-.025em" }}>
              {L("Karier hijau —", "Green careers —")}<br />
              <em style={{ color: "var(--srijau-wine)" }}>{L("masa depanmu, dimulai hari ini.", "your future, starting today.")}</em>
            </h1>
            <p className="mt-5" style={{ fontSize: 18, lineHeight: 1.55, color: "var(--ink)", maxWidth: 460 }}>
              {L("Temukan jalur karier hijau yang cocok untukmu dalam 90 detik. Gratis, tanpa login.", "Find the green-career path that fits you in 90 seconds. Free, no login.")}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button onClick={onDiagnostic} className="btn btn-gold" style={{ fontSize: 16 }}>{PRIMARY} <ArrowRight size={18} strokeWidth={2.4} /></button>
              <button onClick={() => goTo("profil")} className="btn btn-leaf">{L("Lihat data riset", "See the research")}</button>
            </div>
            <div className="mt-3 text-[13px]" style={{ color: "var(--sage)" }}>
              {L("Tanpa kartu kredit. Tanpa pendaftaran. Hanya jujur tentang dirimu.", "No credit card. No sign-up. Just honesty about yourself.")}
            </div>

            {/* Fix 3.2 — 3-benefit strip (no gold CTA here) */}
            <div className="mt-6 flex flex-col gap-2.5" style={{ maxWidth: 460 }}>
              {[
                { Icon: Target, t: L("Tahu jalur karier hijau yang cocok dalam 90 detik", "Know the green-career path that fits you in 90 seconds") },
                { Icon: BookOpen, t: L("Akses kursus + mentor + sertifikasi dari mitra terverifikasi", "Access courses + mentors + certifications from verified partners") },
                { Icon: Search, t: L("Cari lowongan hijau yang match dengan jalur kariermu", "Find green jobs that match your career path") },
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div style={{ width: 30, height: 30, borderRadius: 9, background: "rgba(46,105,81,.10)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <b.Icon size={16} color="var(--srijau-forest)" strokeWidth={2} />
                  </div>
                  <div style={{ fontSize: 14.5, color: "var(--ink)", lineHeight: 1.4, paddingTop: 4 }}>{b.t}</div>
                </div>
              ))}
            </div>
          </div>

          {/* phone-preview visual */}
          <div className="hidden md:flex justify-center">
            <HeroPathwayPreview L={L} />
          </div>
        </div>
      </section>

      {/* ============ S1b HOMEPAGE ROUTER — "Mau mulai dari mana?" ============ */}
      <section id="router" className="mx-auto px-5 pt-14 pb-4 md:pt-16" style={{ maxWidth: 1100 }}>
        <Reveal root={rootRef.current}>
          <div className="text-center">
            <div className="eyebrow" style={{ color: "var(--srijau-forest)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>
              {L("Mulai dari yang paling sesuai", "Start where it fits best")}
            </div>
            <h2 className="font-display mt-2" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>
              {L("Mau mulai dari mana?", "Where do you want to start?")}
            </h2>
            <p className="mt-2 mx-auto" style={{ color: "var(--ink)", fontSize: 16, maxWidth: 540, lineHeight: 1.5 }}>
              {L("Pilih satu yang paling sesuai dengan kebutuhanmu sekarang. Kamu bisa eksplor yang lain kapan saja.", "Pick the one that fits your needs right now. You can explore the rest anytime.")}
            </p>
          </div>
        </Reveal>
        <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { Icon: Search, t: L("Cari Lowongan", "Find Jobs"), d: L("Langsung lihat peluang kerja hijau di Indonesia.", "See green job opportunities in Indonesia right away."), cta: L("Lihat lowongan", "See jobs"), onClick: onRouterCari },
            { Icon: BookOpen, t: L("Belajar Green Jobs", "Learn Green Jobs"), d: L("Pahami dulu apa itu green career, ESG, green finance, dll.", "Understand green careers, ESG, green finance, and more first."), cta: L("Mulai belajar", "Start learning"), onClick: () => goTo("belajar") },
            { Icon: Target, t: L("Cek Kesiapan Karier", "Check Readiness"), d: L("Diagnostik 90 detik — tahu jalur paling cocok.", "90-second diagnostic — find your best-fit path."), cta: L("Mulai diagnostik", "Start diagnostic"), onClick: onDiagnostic },
            { Icon: Users, t: L("Gabung Komunitas", "Join the Community"), d: L("Bertemu perempuan lain yang sedang transisi ke green career.", "Meet other women transitioning into green careers."), cta: L("Lihat komunitas", "See community"), onClick: onRouterKomunitas },
          ].map((c, i) => (
            <Reveal key={i} root={rootRef.current} delay={i * 70} className="h-full">
              <div className="card h-full flex flex-col p-6" style={{ background: "var(--cream)", borderRadius: 22, borderWidth: 0.5, transition: "transform .2s ease, box-shadow .2s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-soft)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "var(--shadow-card)"; }}>
                <c.Icon size={40} color="var(--leaf)" strokeWidth={1.6} />
                <div className="font-display mt-4" style={{ fontSize: 20, color: "var(--ink)", fontWeight: 500, lineHeight: 1.2 }}>{c.t}</div>
                <div className="mt-2 text-sm flex-1" style={{ color: "var(--sage)", lineHeight: 1.5 }}>{c.d}</div>
                <button onClick={c.onClick} className="btn btn-leaf mt-4" style={{ fontSize: 14, padding: "11px 16px" }}>
                  {c.cta} <ArrowRight size={16} strokeWidth={2.2} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ S2 TRUST STRIP ============ */}
      <section style={{ background: "var(--ivory)", borderTop: "1px solid var(--mist)", borderBottom: "1px solid var(--mist)" }}>
        <div className="mx-auto px-5 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2" style={{ maxWidth: 1180 }}>
          <span className="text-sm" style={{ color: "var(--ink)", fontWeight: 600 }}>{L("Dibangun bersama 25 perempuan pertama kami", "Built with our first 25 women")}</span>
        </div>
      </section>

      {/* ============ S3 MISI ============ */}
      <section id="misi" className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1100 }}>
        <Reveal root={rootRef.current}>
          <h2 className="font-display" style={{ fontSize: "clamp(26px,3.5vw,38px)", lineHeight: 1.15, color: "var(--forest)", letterSpacing: "-.02em", textWrap: "balance", maxWidth: 820 }}>
            {L("Indonesia butuh 1,8 juta pekerjaan hijau pada 2030. ", "Indonesia needs 1.8 million green jobs by 2030. ")}
            <em style={{ color: "var(--srijau-wine)" }}>{L("Perempuan adalah jawaban yang paling sering dilupakan.", "Women are the most overlooked answer.")}</em>
          </h2>
        </Reveal>
        <div className="mt-9 grid sm:grid-cols-3 gap-4">
          {[
            { v: "1,8 jt", l: L("pekerjaan hijau ditargetkan 2030", "green jobs targeted by 2030"), src: "BAPPENAS" },
            { v: "2,6%", l: L("pekerja Indonesia di sektor hijau saat ini", "of Indonesian workers in green sectors today"), src: "ILO" },
            { v: "~52%", l: L("partisipasi kerja perempuan — stagnan 20 tahun", "female labor participation — flat for 20 years"), src: "BPS" }].
            map((s, i) =>
            <Reveal key={i} root={rootRef.current} delay={i * 80}>
              <div className="card p-5 h-full">
                <div className="font-display" style={{ fontSize: 36, color: "var(--srijau-wine)", lineHeight: 1, letterSpacing: "-.02em" }}>{s.v}</div>
                <div className="mt-2 text-sm" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{s.l}</div>
                <div className="mt-2 text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{s.src}</div>
              </div>
            </Reveal>
            )}
        </div>
        <Reveal root={rootRef.current}>
          <p className="mt-7 serif-accent" style={{ fontSize: 22, color: "var(--forest)", textWrap: "balance" }}>
            {L("Srijau menutup tiga jurang sekaligus: informasi, konversi, dan dukungan.", "Srijau closes three gaps at once: information, conversion, and support.")}
          </p>
        </Reveal>
      </section>

      {/* ============ S4 CAPABILITIES ============ */}
      <section id="cara" style={{ background: "var(--sand)" }}>
        <div className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1100 }}>
          <Reveal root={rootRef.current}>
            <div className="text-center">
              <div className="eyebrow" style={{ color: "var(--srijau-wine)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{L("Cara kerja", "How it works")}</div>
              <h2 className="font-display mt-2" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>{L("Bagaimana Srijau bekerja", "How Srijau works")}</h2>
              <p className="mt-2" style={{ color: "var(--ink)", fontSize: 16 }}>{L("Empat langkah, satu jalur yang jelas.", "Four steps, one clear path.")}</p>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4">
            {caps.map((c, i) =>
              <Reveal key={i} root={rootRef.current} delay={i * 70}>
                <div className="card p-5 h-full">
                  <div style={{ width: 44, height: 44, borderRadius: 13, background: c.accentBg || "rgba(123,45,63,.08)", color: c.accent || "var(--srijau-wine)", display: "grid", placeItems: "center" }}>
                    <c.Icon size={22} strokeWidth={1.6} />
                  </div>
                  <div className="font-display mt-3" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.2 }}>{c.t}</div>
                  <div className="mt-1.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{c.d}</div>
                </div>
              </Reveal>
              )}
          </div>
          <div className="mt-10 text-center">
            <button onClick={onDiagnostic} className="btn btn-gold" style={{ fontSize: 15.5 }}>{L("Saya Ingin Tahu", "I Want to Know")} <ArrowRight size={17} strokeWidth={2.4} /></button>
          </div>
        </div>
      </section>

      {/* ============ S4b BELAJAR BIDANG HIJAU (Fix 1.3) ============ */}
      <section id="belajar" className="mx-auto px-5 py-16 md:py-20" style={{ maxWidth: 1100 }}>
        <Reveal root={rootRef.current}>
          <div className="text-center">
            <div className="eyebrow" style={{ color: "var(--srijau-wine)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{L("Bidang hijau", "Green fields")}</div>
            <h2 className="font-display mt-2" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>{L("Belajar bidang hijau", "Learn the green fields")}</h2>
            <p className="mt-2" style={{ color: "var(--ink)", fontSize: 16 }}>{L("Pahami dulu bidangnya sebelum memilih jalur.", "Understand a field before choosing your path.")}</p>
          </div>
        </Reveal>
        <div className="mt-9 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {(BIDANG || []).map((b, i) => (
            <Reveal key={b.slug} root={rootRef.current} delay={i * 60} className="h-full">
              <button onClick={() => onOpenBidang(b.slug)} className="card text-left p-5 h-full w-full flex flex-col">
                <div style={{ width: 46, height: 46, borderRadius: 13, background: "rgba(46,105,81,.10)", display: "grid", placeItems: "center" }}>
                  <BidangIcon name={b.icon} size={24} />
                </div>
                <div className="font-display mt-3" style={{ fontSize: 18, color: "var(--forest)", lineHeight: 1.2 }}>{b.name}</div>
                <div className="mt-1.5 text-sm flex-1" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{b.headline}</div>
                <div className="mt-3 flex items-center gap-1.5 text-sm" style={{ color: "var(--leaf)", fontWeight: 600 }}>
                  {L("Pelajari", "Learn")} <ChevronDown size={14} style={{ transform: "rotate(-90deg)" }} />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ EcoPulse — thin signal strip (between S4 & S5) ============ */}
      <div className="pt-8 md:pt-10">
        <Reveal root={rootRef.current}>
          <EcoLandingStrip lang={lang} onLearnMore={() => setEcoOpen(true)} />
        </Reveal>
      </div>

      {/* ============ S5 PROFIL 25 CALON PENGGUNA (v9 Fix B) ============ */}
      <section id="profil" className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1100 }}>
        <Reveal root={rootRef.current}>
          <div className="text-center">
            <div className="eyebrow" style={{ color: "var(--sage)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{L("Data riset pre-pilot", "Pre-pilot research data")}</div>
            <h2 className="font-display mt-2 mx-auto" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em", textWrap: "balance", maxWidth: 760 }}>{L("Yang kami pelajari dari 25 perempuan pertama kami", "What we learned from our first 25 women")}</h2>
            <p className="mt-3 mx-auto" style={{ color: "var(--ink)", fontSize: 16, maxWidth: 600, lineHeight: 1.55 }}>{L("Sebelum kami launching, kami bicara dengan 25 perempuan yang ngisi survei pre-pilot di akhir Mei 2026. Ini realitas mereka. Ini yang kami bangun untuk.", "Before launching, we spoke with 25 women who took our pre-pilot survey in late May 2026. This is their reality. This is who we're building for.")}</p>
          </div>
        </Reveal>
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { n: "76%", l: L("berusia 25–34 tahun", "aged 25–34"), b: L("Mereka di titik karier “sekarang atau gak akan pernah” — pivot ke green career sekarang sambil masih punya energi belajar.", "They're at the “now or never” point — pivoting to a green career while they still have the energy to learn.") },
            { n: "40%", l: L("sedang transisi karier", "mid career-transition"), b: L("10 dari 25 sedang ganti karier dari sektor non-hijau. 32% pekerja kantoran. Sisanya: wirausaha, freelancer, ibu rumah tangga.", "10 of 25 are switching from non-green sectors. 32% are office workers. The rest: entrepreneurs, freelancers, homemakers.") },
            { n: "68%", l: L("tahu dari teman", "heard from a friend"), b: L("Sebagian besar datang karena ada teman yang sudah bicara tentang Srijau — bukan dari iklan. Word of mouth adalah modal utama kami.", "Most came because a friend had talked about Srijau — not from ads. Word of mouth is our main capital.") },
            { n: "80%", l: L("akses dari HP", "access from a phone"), b: L("Kami merancang Srijau dari layar mobile dulu, baru desktop. Kalau tidak nyaman di HP, kami anggap belum jadi.", "We design Srijau mobile-first, then desktop. If it isn't comfortable on a phone, we consider it unfinished.") },
            { n: "48%", l: L("minta konten edukasi sektoral", "want sectoral education"), b: L("Bukan fitur baru. Bukan harga murah. Yang paling dibutuhkan: penjelasan apa itu green finance, ESG, fashion lestari — dalam bahasa yang masuk akal.", "Not new features. Not lower prices. What's most needed: plain-language explanations of green finance, ESG, sustainable fashion.") },
          ].map((c, i) => (
            <Reveal key={i} root={rootRef.current} delay={i * 60} className="h-full">
              <div className="card h-full flex flex-col p-6" style={{ background: "var(--cream)", borderRadius: 22, borderWidth: 0.5, transition: "transform .2s ease, box-shadow .2s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-soft)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "var(--shadow-card)"; }}>
                <div className="font-display" style={{ fontSize: 48, fontWeight: 500, color: "var(--forest)", lineHeight: 1, letterSpacing: "-.02em" }}>{c.n}</div>
                <div className="mt-2" style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)" }}>{c.l}</div>
                <div className="mt-3 text-sm flex-1" style={{ color: "var(--sage)", lineHeight: 1.6 }}>{c.b}</div>
              </div>
            </Reveal>
          ))}
          {/* Quote card — spans remaining column on lg */}
          <Reveal root={rootRef.current} delay={300} className="h-full">
            <div className="card h-full flex flex-col p-6" style={{ background: "var(--sand)", borderRadius: 22, borderWidth: 0.5 }}>
              <div className="flex items-center justify-between gap-2">
                <div className="text-[12px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".1em" }}>{L("Salah satu dari mereka bilang", "One of them said")}</div>
                <div className="text-[11px] flex items-center gap-1" style={{ color: "var(--sage)" }}>⏱ {L("30 detik baca", "30 sec read")}</div>
              </div>
              <div className="serif-accent mt-2.5" style={{ fontSize: 19, color: "var(--srijau-wine)", lineHeight: 1.4, textWrap: "pretty", flex: 1 }}>
                {L("“Kontennya lebih banyak. Khususnya tentang green finance dan fashion lestari — banyak yang belum mengetahui istilah-istilah itu.”", "“More content, please. Especially about green finance and sustainable fashion — many don't know those terms yet.”")}
              </div>
              <div className="mt-3">
                <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>— R.P., 25–34, {L("Jakarta Timur", "East Jakarta")}</div>
                <div className="text-[11.5px]" style={{ color: "var(--sage)" }}>{L("Calon pengguna Srijau · survei pre-pilot Mei 2026", "Prospective Srijau user · pre-pilot survey May 2026")}</div>
              </div>
            </div>
          </Reveal>
        </div>
        <p className="mt-7 text-center text-[12.5px] mx-auto" style={{ color: "var(--sage)", maxWidth: 680, lineHeight: 1.5 }}>
          {L("Disclosure: data dari survei pre-pilot 29 Mei – 1 Juni 2026, n=25 responden. Detail metodologi: ", "Disclosure: data from the pre-pilot survey 29 May – 1 June 2026, n=25 respondents. Methodology detail: ")}
          <button onClick={() => setCaraOpen(true)} style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>{L("Cara kami mengukur dampak", "How we measure impact")} →</button>
        </p>
      </section>

      {/* ============ S5b EXPERT SHARE ============ */}
      <section id="pakar" style={{ background: "var(--ivory)", borderTop: "1px solid var(--mist)" }}>
        <div className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1100 }}>
          <Reveal root={rootRef.current}>
            <div className="text-center">
              <div className="eyebrow" style={{ color: "var(--srijau-wine)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>{L("Expert Share", "Expert Share")}</div>
              <h2 className="font-display mt-2" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em", textWrap: "balance" }}>
                {L("Belajar langsung dari ", "Learn directly from ")}<em style={{ color: "var(--srijau-wine)" }}>{L("pemimpin perempuan hijau.", "women leading the green economy.")}</em>
              </h2>
              <p className="mt-2" style={{ color: "var(--ink)", fontSize: 16 }}>{L("Wawancara praktisi — pelajaran nyata dari lapangan, bukan teori.", "Practitioner interviews — real lessons from the field, not theory.")}</p>
            </div>
          </Reveal>
          {isMobile ?
            <div className="mt-8 snap-x" style={{ marginLeft: -20, marginRight: -20, paddingLeft: 20, paddingRight: 20 }}>
              {EXPERTS.map((e, i) =>
              <div key={e.id} style={{ width: 300 }}>{ExpertMini(e)}</div>
              )}
            </div> :

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERTS.map((e, i) =>
              <Reveal key={e.id} root={rootRef.current} delay={i * 70} className="h-full">{ExpertMini(e)}</Reveal>
              )}
            </div>
            }
        </div>
      </section>

      {/* ============ S6 PRICING ============ */}
      <section id="harga" style={{ background: "var(--sand)" }}>
        <div className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1180 }}>
          <Reveal root={rootRef.current}>
            <div className="text-center">
              <h2 className="font-display" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>{L("Mulai gratis. Naik tingkat saat kamu siap.", "Start free. Level up when you're ready.")}</h2>
              <p className="mt-2" style={{ color: "var(--ink)", fontSize: 16 }}>{L("Diagnostik dan Jalur Karierku selalu gratis — selamanya.", "The diagnostic and Jalur Karierku are always free — forever.")}</p>
            </div>
          </Reveal>

          {/* billing toggle */}
          <div className="mt-6 flex justify-center">
            <div style={{ display: "inline-grid", gridTemplateColumns: "1fr 1fr", padding: 4, background: "var(--ivory)", borderRadius: 999, border: "1px solid var(--mist)" }}>
              {[{ k: false, l: L("Bulanan", "Monthly") }, { k: true, l: L("Tahunan · −15%", "Annual · −15%") }].map((o) =>
                <button key={String(o.k)} onClick={() => setAnnual(o.k)} style={{
                  padding: "9px 20px", borderRadius: 999, fontSize: 13.5, fontWeight: 700,
                  background: annual === o.k ? "var(--srijau-wine)" : "transparent",
                  color: annual === o.k ? "var(--ivory)" : "var(--sage)", transition: "all .2s ease"
                }}>{o.l}</button>
                )}
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
            {TIERS.map((tier, i) => {
                const free = tier.id === "gratis";
                const monthly = annual ? tier.annualPerMonth : tier.pricePerMonth;
                const badge = free ? { t: L("Mulai di sini", "Start here"), c: "var(--srijau-forest)", solid: false } :
                tier.popular ? { t: L("Paling dipilih", "Most chosen"), c: "var(--gold)", solid: true } :
                tier.id === "profesional" ? { t: L("Garansi outcome", "Outcome guarantee"), c: "var(--srijau-wine)", solid: false } :
                { t: L("Langkah awal", "First step"), c: "var(--srijau-leaf)", solid: false };
                return (
                  <Reveal key={tier.id} root={rootRef.current} delay={i * 60} className="h-full">
                  <div className="card h-full flex flex-col p-5 relative" style={{
                      borderColor: tier.popular ? "var(--gold)" : "var(--mist)",
                      borderWidth: tier.popular ? 2 : 1,
                      transform: tier.popular ? "scale(1.03)" : "none",
                      boxShadow: tier.popular ? "var(--shadow-glow-wine)" : "var(--shadow-card)",
                      zIndex: tier.popular ? 2 : 1
                    }}>
                    {badge &&
                      <div className="self-start mb-2" style={{
                        padding: "4px 10px", borderRadius: 999, fontSize: 10, fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: ".04em",
                        background: badge.solid ? badge.c : "transparent",
                        color: badge.solid ? "#3a2a10" : badge.c,
                        border: badge.solid ? "none" : `1.5px solid ${badge.c}`
                      }}>{badge.t}</div>
                      }
                    <div className="font-display" style={{ fontSize: 20, color: "var(--forest)" }}>{lang === "en" ? tier.en : tier.name}</div>
                    <div className="serif-accent" style={{ fontSize: 16, color: "var(--srijau-wine)" }}>{lang === "en" ? tier.enBlurb : tier.blurb}</div>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-display" style={{ fontSize: 30, color: "var(--forest)", letterSpacing: "-.01em" }}>
                        {free ? "Rp 0" : `Rp ${monthly.toLocaleString("id-ID")}`}
                      </span>
                      {!free && <span style={{ fontSize: 12, color: "var(--sage)", fontWeight: 600 }}>/{L("bln", "mo")}</span>}
                    </div>
                    <div className="mt-3 flex flex-col gap-1.5 flex-1">
                      {tier.perks.slice(0, 4).map((p, j) =>
                        <div key={j} className="flex items-start gap-2 text-[13px]" style={{ color: "var(--ink)" }}>
                          <Check size={13} color="var(--srijau-forest)" strokeWidth={3} style={{ marginTop: 3, flexShrink: 0 }} />
                          {trL(p, lang)}
                        </div>
                        )}
                    </div>
                    <button
                        onClick={() => free ? onDiagnostic() : onChooseTier(tier.id)}
                        className={`btn mt-4 ${tier.popular ? "btn-gold" : "btn-leaf"}`}
                        style={tier.popular ? {} : { borderColor: tier.id === "profesional" ? "var(--srijau-wine)" : "var(--srijau-forest)", color: tier.id === "profesional" ? "var(--srijau-wine)" : "var(--srijau-forest)" }}>
                        
                      {free ? L("Mulai gratis", "Start free") : `${L("Pilih", "Choose")} ${lang === "en" ? tier.en : tier.name}`}
                    </button>
                  </div>
                </Reveal>);

              })}
          </div>
          <p className="mt-6 text-center text-[13px]" style={{ color: "var(--sage)", maxWidth: 560, margin: "24px auto 0" }}>
            {L("Pembatalan satu klik. Tanpa kontrak. Kamu tetap punya akses penuh ke diagnostik dan Jalur Karierku meskipun tidak berlangganan.", "One-click cancellation. No contract. You keep full access to the diagnostic and Jalur Karierku even without a subscription.")}
          </p>
        </div>
      </section>

      {/* S7 impact-measurement section moved to footer link → /cara-pengukuran-dampak (v9 Fix A) */}

      {/* ============ S8 CERITA & BUKTI (empty state) ============ */}
      <section className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 1100, height: "490px" }}>
        <Reveal root={rootRef.current}>
          <div className="text-center mx-auto" style={{ maxWidth: 640 }}>
            <h2 className="font-display" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>
              {L("Cerita yang ", "Stories ")}<em style={{ color: "var(--srijau-wine)" }}>{L("akan datang.", "yet to come.")}</em>
            </h2>
            <p className="mt-3" style={{ color: "var(--ink)", fontSize: 16, lineHeight: 1.55 }}>
              {L("Cohort pertama dimulai Desember 2026. Cerita dan suara mereka akan kami muat di sini — apa adanya.",
                "The first cohort begins December 2026. Their stories and voices will live here — exactly as they are.")}
            </p>
          </div>
        </Reveal>
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) =>
            <Reveal key={i} root={rootRef.current} delay={i * 80}>
              <div className="card p-5 h-full flex flex-col items-center text-center" style={{ borderStyle: "dashed", background: "rgba(241,234,224,.5)" }}>
                <div style={{ width: 56, height: 56, borderRadius: 999, background: "rgba(154,147,135,.14)", display: "grid", placeItems: "center" }}>
                  <UserRound size={26} color="var(--sage)" strokeWidth={1.6} />
                </div>
                <div className="serif-accent mt-4" style={{ fontSize: 17, color: "var(--sage)", lineHeight: 1.35 }}>
                  {L("Cerita akan tersedia setelah +12 minggu", "A story will appear after +12 weeks")}
                </div>
              </div>
            </Reveal>
            )}
        </div>
        <div className="mt-7 text-center">
          <button onClick={onDiagnostic} className="text-sm" style={{ color: "var(--srijau-wine)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
            {L("Mau jadi cerita pertama? Daftar sekarang", "Want to be the first story? Start now")} <ArrowRight size={15} />
          </button>
        </div>
        {/* partner logos retained */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {partners.map((p, i) =>
            <span key={i} className="font-display" style={{ fontSize: 16, color: "var(--forest)", opacity: .6 }}>{p}</span>
            )}
        </div>
      </section>

      {/* ============ S8 FAQ ============ */}
      <section id="faq" style={{ background: "var(--sand)" }}>
        <div className="mx-auto px-5 py-16 md:py-24" style={{ maxWidth: 760 }}>
          <Reveal root={rootRef.current}>
            <h2 className="font-display text-center" style={{ fontSize: "clamp(26px,3.5vw,38px)", color: "var(--forest)", letterSpacing: "-.02em" }}>{L("Pertanyaan yang sering muncul", "Frequently asked questions")}</h2>
          </Reveal>
          <div className="mt-8 flex flex-col gap-2.5">
            {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={i} className="card overflow-hidden" style={{ padding: 0 }}>
                  <button onClick={() => setOpenFaq(open ? -1 : i)} className="w-full flex items-center justify-between gap-3 text-left p-4">
                    <span className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.3 }}>{f.q}</span>
                    <ChevronDown size={18} color="var(--srijau-wine)" style={{ flexShrink: 0, transform: open ? "rotate(180deg)" : "none", transition: "transform .25s ease" }} />
                  </button>
                  {open &&
                    <div className="px-4 pb-4 anim-fade-up" style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--ink)" }}>{f.a}</div>
                    }
                </div>);

              })}
          </div>
        </div>
      </section>

      {/* ============ S9 FINAL CTA ============ */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-srijau)" }}>
        <div className="grain" style={{ position: "absolute", inset: 0, opacity: .25 }} />
        <div className="relative mx-auto px-5 py-20 md:py-28 text-center" style={{ maxWidth: 820 }}>
          <h2 className="font-display" style={{ fontSize: "clamp(30px,4.5vw,50px)", color: "var(--ivory)", lineHeight: 1.08, letterSpacing: "-.02em", textWrap: "balance" }}>
            {L("Karier hijau, masa depanmu — ", "Green careers, your future — ")}<em style={{ color: "var(--srijau-gold-soft)" }}>{L("dimulai hari ini.", "starting today.")}</em>
          </h2>
          <p className="mt-4" style={{ color: "rgba(255,254,250,.85)", fontSize: 17 }}>{L("Gratis. 90 detik. Tanpa login. Tanpa risiko.", "Free. 90 seconds. No login. No risk.")}</p>
          <button onClick={onDiagnostic} className="btn mt-7" style={{ background: "var(--ivory)", color: "var(--srijau-wine)", fontSize: 16.5, fontWeight: 700, padding: "16px 28px" }}>
            {L("Cari Tahu", "Find out")} <ArrowRight size={18} strokeWidth={2.4} />
          </button>
          <div className="mt-4 flex items-center justify-center gap-4 text-[13px]" style={{ color: "rgba(255,254,250,.7)" }}>
            <span className="flex items-center gap-1.5"><Phone size={13} /> +62 811-664-6615</span>
            <span className="flex items-center gap-1.5"><MessageCircle size={13} /> {L("Bantuan WhatsApp", "WhatsApp help")}</span>
          </div>
        </div>
      </section>

      {/* ============ S10 FOOTER ============ */}
      <footer style={{ background: "var(--charcoal)" }}>
        <div className="mx-auto px-5 py-12" style={{ maxWidth: 1100 }}>
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--gradient-srijau)", display: "grid", placeItems: "center" }}>
                  <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 16 }}>S</span>
                </div>
                <span className="font-display" style={{ fontSize: 18, color: "var(--ivory)" }}>Srijau</span>
              </div>
              <div className="serif-accent mt-3" style={{ fontSize: 16, color: "var(--srijau-gold-soft)", lineHeight: 1.3 }}>{L("Karier hijau, dibangun oleh perempuan Indonesia", "Green careers, built by Indonesian women")}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--srijau-gold-soft)", fontWeight: 700 }}>{L("Dampak", "Impact")}</div>
              <div className="flex flex-col gap-2 items-start">
                <button onClick={() => setCaraOpen(true)} className="text-left methodology-link" style={{ color: "rgba(255,254,250,.5)", fontSize: 13, fontWeight: 400 }}>{L("Cara kami mengukur dampak", "How we measure impact")} →</button>
              </div>
            </div>
            {[
              { h: L("Perusahaan", "Company"), items: [L("Tentang", "About"), L("Misi", "Mission"), L("Mitra", "Partners"), L("Kontak", "Contact")] },
              { h: "Legal", items: [L("Privasi (UU PDP)", "Privacy (PDP Law)"), L("Syarat", "Terms"), L("Keamanan", "Security")] }].
              map((col, i) =>
              <div key={i}>
                <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--srijau-gold-soft)", fontWeight: 700 }}>{col.h}</div>
                <div className="flex flex-col gap-2">
                  {col.items.map((it) => <span key={it} className="text-sm" style={{ color: "rgba(255,254,250,.7)" }}>{it}</span>)}
                </div>
              </div>
              )}
          </div>
          <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,254,250,.12)" }}>
            <div className="text-[12px]" style={{ color: "rgba(255,254,250,.5)" }}>© 2026 Srijau · {L("Dibangun di Indonesia dengan ❤️", "Built in Indonesia with ❤️")}</div>
            <button onClick={onOpenFullSurvey} className="text-[12px]" style={{ color: "var(--srijau-gold-soft)", fontWeight: 600 }}>
              {L("Bagikan masukan untuk Srijau", "Share feedback for Srijau")} →
            </button>
            <button onClick={onOpenMentorApply} className="text-[12px]" style={{ color: "var(--srijau-gold-soft)", fontWeight: 600 }}>
              {L("Daftar Jadi Mentor", "Become a Mentor")} →
            </button>
            <div className="flex items-center gap-4" style={{ color: "rgba(255,254,250,.7)" }}>
              <Instagram size={18} /><Youtube size={18} /><span className="text-sm font-semibold">in</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ STICKY BOTTOM CTA (mobile) ============ */}
      <div className="md:hidden" style={{
          position: "sticky", bottom: 0, zIndex: 40,
          background: "rgba(250,246,240,.95)", backdropFilter: "blur(14px)",
          borderTop: "1px solid var(--mist)", boxShadow: "0 -6px 20px rgba(26,22,18,.08)",
          padding: "10px 16px calc(10px + env(safe-area-inset-bottom))",
          display: showBottom ? "flex" : "none", alignItems: "center", justifyContent: "space-between", gap: 12
        }}>
        <div className="text-[12px]" style={{ color: "var(--ink)", fontWeight: 600, lineHeight: 1.2 }}>
          {L("Gratis · 90 detik · tanpa login", "Free · 90 sec · no login")}
        </div>
        <button onClick={onDiagnostic} className="btn btn-gold" style={{ padding: "11px 18px", fontSize: 14, flexShrink: 0 }}>{L("Cek kariermu", "Check yours")}</button>
      </div>
    </div>

    {/* ============ N17 / N19 deep-dive overlays (siblings, so print can isolate them) ============ */}
    {tocOpen &&
      <TheoryOfChangeScreen
        onClose={() => setTocOpen(false)}
        onOpenMethod={() => {setTocOpen(false);setMethodOpen(true);}} />

      }
    {methodOpen &&
      <MethodologyScreen onClose={() => setMethodOpen(false)} />
      }
    {caraOpen &&
      <CaraPengukuranScreen onClose={() => setCaraOpen(false)} />
      }
    {ecoOpen &&
      <EcoLearnMoreModal
        lang={lang}
        onClose={() => setEcoOpen(false)}
        onSeePricing={() => {setEcoOpen(false);goTo("harga");}} />

      }
    </>);

}

// Hero visual: the Srijau brand mark on a warm brand-mesh card with the tagline.
function HeroPathwayPreview({ L }) {
  return (
    <div style={{ position: "relative", width: 320, display: "flex", justifyContent: "center" }}>
      {/* soft brand halo behind the card */}
      <div style={{
        position: "absolute", top: 24, left: "50%", transform: "translateX(-50%)",
        width: 300, height: 300, borderRadius: "50%",
        background: "var(--gradient-mesh)", filter: "blur(10px)", opacity: .95, zIndex: 0
      }} />
      <div className="grain anim-fade-up" style={{
        position: "relative", zIndex: 1, width: 300, borderRadius: 36,
        background: "linear-gradient(160deg, rgba(255,254,250,.92) 0%, rgba(241,234,224,.7) 100%)",
        border: "1px solid var(--mist)",
        boxShadow: "0 30px 70px -20px rgba(26,22,18,.32), 0 0 0 8px rgba(123,45,63,.05)",
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "38px 30px 30px", overflow: "hidden"
      }}>
        <img src="assets/srijau-mark.png" alt="Srijau" style={{
          width: 148, height: "auto", display: "block",
          filter: "drop-shadow(0 10px 22px rgba(123,45,63,.18))"
        }} />
        <div className="serif-accent mt-6 text-center" style={{ fontSize: 25, color: "var(--srijau-wine)", lineHeight: 1.15 }}>
          {L("Kemakmuran yang berakar", "Prosperity that takes root")}
        </div>
        <div className="text-center mt-2.5" style={{ fontSize: 13, color: "var(--forest)", fontWeight: 600, maxWidth: 230, lineHeight: 1.45 }}>
          {L("Karier hijau, dibangun oleh perempuan Indonesia.", "Green careers, built by Indonesian women.")}
        </div>
      </div>
    </div>);

}

Object.assign(window, { LandingPage, Reveal, HeroPathwayPreview });