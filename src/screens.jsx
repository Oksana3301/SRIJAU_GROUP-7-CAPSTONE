// screens.jsx — all 9 screens for Srijau prototype.

// ============================ HOME ===========================
function HomeScreen({ onOpenStory, onOpenExpert, onStartDiagnostic, onOpenImpact, onOpenCompare, onOpenBidang, showRouterBanner, onDismissBanner, onOpenArticle, onOpenInsight, onOpenExpertShare, onSeeResearch, disclosure }) {
  const t = useT();
  const lang = useLang();
  const { Compass, FileText, Link2, HandHeart } = LucideReact;
  // Sticky-CTA visibility: fade in after hero scrolls past.
  const [showSticky, setShowSticky] = useState(false);
  const scrollRef = useRef(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    function onScroll() { setShowSticky(el.scrollTop > 240); }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={scrollRef} className="scroll-area pb-28" style={{ height: "100%" }}>
      {/* v11 — Layer 4 status strip + focus/lengkap toggle */}
      {disclosure && <StatusStrip jalur={disclosure.jalur} />}
      {disclosure && <DisclosureToggle onFocus={disclosure.onFocus} />}
      {/* Skip-diagnostic recovery banner (Fix #4 backend) */}
      {showRouterBanner && (
        <div className="px-4 py-2.5 flex items-center gap-2" style={{ background: "var(--paper)", borderBottom: "1px solid var(--mist)" }}>
          <div className="flex-1 text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.35 }}>
            {t("Belum punya Jalur Karierku?")}{" "}
            <button onClick={onStartDiagnostic} style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>
              {t("Cek 90 detik biar rekomendasi lebih akurat")} →
            </button>
          </div>
          <button onClick={onDismissBanner} style={{ color: "var(--sage)", padding: 2, flexShrink: 0 }}><X size={16} /></button>
        </div>
      )}
      {/* Hero */}
      <section className="relative px-5 pt-10 pb-8 overflow-hidden">
        {/* organic blobs — brand wine / forest / gold */}
        <div className="blob" style={{
          width: 320, height: 260, top: -80, right: -90,
          background: "radial-gradient(circle at 40% 40%, rgba(123,45,63,.30), rgba(123,45,63,0) 70%)",
        }} />
        <div className="blob" style={{
          width: 260, height: 220, top: 40, left: -100,
          background: "radial-gradient(circle at 60% 50%, rgba(46,105,81,.30), rgba(46,105,81,0) 70%)",
        }} />
        <div className="blob grain" style={{
          width: 240, height: 200, top: 100, right: -40,
          background: "radial-gradient(circle at 50% 50%, rgba(200,155,92,.30), rgba(200,155,92,0) 70%)",
        }} />

        <div className="relative">
          <div className="flex items-center gap-2 mb-5">
            <div style={{
              width: 30, height: 30, borderRadius: 9, background: "var(--gradient-srijau)",
              display: "grid", placeItems: "center", boxShadow: "var(--shadow-glow-wine)",
            }}>
              <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 18, lineHeight: 1 }}>S</span>
            </div>
            <div className="font-display" style={{ fontSize: 20, color: "var(--forest)", fontWeight: 600, letterSpacing:"-.01em" }}>
              Srijau
            </div>
            <div className="pill pill-leaf" style={{ fontSize: 10 }}>BETA</div>
          </div>
          <h1
            className="font-display anim-fade-up"
            style={{
              fontSize: 38, lineHeight: 1.05, color: "var(--forest)",
              letterSpacing: "-.02em", textWrap: "balance", fontWeight: 600,
            }}
          >
            {t("Karier hijau,")}
            <br />
            <em style={{ color: "var(--srijau-wine)" }}>{t("masa depanmu.")}</em>
          </h1>
          <p
            className="anim-fade-up mt-3"
            style={{ animationDelay: "120ms", color: "var(--ink)", fontSize: 15, lineHeight: 1.5, maxWidth: 320 }}
          >
            {t("Untuk perempuan Indonesia yang ingin tumbuh bersama bumi. Temukan jalurmu — pekerjaan, pelatihan, atau bisnis hijau.")}
          </p>

          <div className="mt-5 text-[12px]">
            <button onClick={onOpenCompare} style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>
              {t("Mulai dengan gratis")} →
            </button>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="px-5">
        <div className="card flex items-center justify-center gap-10 py-3.5" style={{ background: "var(--gradient-srijau)", border: "none" }}>
          {[
            { v: "1.8jt", l: "Pekerjaan hijau 2030" },
          ].map((s, i, arr) => (
            <React.Fragment key={s.l}>
              <div className="text-center px-2">
                <div className="font-display" style={{ color: "var(--srijau-gold-soft)", fontSize: 20, lineHeight: 1 }}>{s.v}</div>
                <div className="text-[10px] mt-1 uppercase tracking-wider" style={{ color: "rgba(255,254,250,.82)" }}>{t(s.l)}</div>
              </div>
              {i < arr.length - 1 && <div style={{ width: 1, height: 28, background: "rgba(255,254,250,.28)" }} />}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Mission — what Srijau does & why */}
      <section className="px-5 pt-9">
        <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".16em" }}>
          {t("Misi kami")}
        </div>
        <h2 className="font-display" style={{ fontSize: 23, lineHeight: 1.18, color: "var(--forest)", letterSpacing: "-.01em", textWrap: "balance" }}>
          {t("Indonesia butuh 1,8 juta pekerjaan hijau pada 2030.")}{" "}
          <em style={{ color: "var(--srijau-wine)" }}>{t("Perempuan sering jadi jawaban yang terlewat.")}</em>
        </h2>
        <p className="mt-2.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.55 }}>
          {t("Srijau menutup tiga jurang sekaligus — informasi, konversi, dan dukungan — agar lebih banyak perempuan benar-benar sampai ke pekerjaan hijau.")}
        </p>
      </section>

      {/* Features — how it works */}
      <section className="px-5 pt-7">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-display" style={{ fontSize: 22, color: "var(--forest)", letterSpacing: "-.01em" }}>
            {t("Bagaimana Srijau bekerja")}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { Icon: Compass,   t: t("Diagnostik 90 detik"),      d: t("7 pertanyaan, satu jalur yang dipersonalisasi.") },
            { Icon: FileText,  t: t("Jalur Karierku"),             d: t("Yang kamu punya, yang kamu perlu, satu langkah.") },
            { Icon: Link2,     t: t("Matchmaking transparan"),  d: t("Lowongan & kursus yang cocok — lengkap alasannya.") },
            { Icon: HandHeart, t: t("Mentor + Validasi"),       d: t("Dampingan manusia dan outcome terverifikasi.") },
          ].map((c, i) => (
            <div key={i} className="card p-3.5 anim-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(123,45,63,.08)", color: "var(--srijau-wine)", display: "grid", placeItems: "center" }}>
                <c.Icon size={19} strokeWidth={1.7} />
              </div>
              <div className="font-display mt-2.5" style={{ fontSize: 15, color: "var(--forest)", lineHeight: 1.2 }}>{c.t}</div>
              <div className="mt-1 text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{c.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Belajar bidang hijau (Fix 1.3) */}
      <BelajarBidang onOpenBidang={onOpenBidang} />

      {/* Insight Hub (v9 Fix C) */}
      {onOpenArticle && <InsightHub onOpenArticle={onOpenArticle} onOpenInsight={onOpenInsight} />}

      {/* Reset Trend — Research Share collection (v10/v12) */}
      {onOpenExpertShare && <ExpertShareHub onOpen={onOpenExpertShare} onSeeAll={onSeeResearch} />}

      {/* Stories — streamed as a swipe carousel */}
      <section className="pt-9">
        <div className="px-5 flex items-baseline justify-between mb-3">
          <h2 className="font-display" style={{ fontSize: 24, color: "var(--forest)", letterSpacing:"-.01em" }}>
            {t("Kisah mereka")}
          </h2>
          <span className="text-xs flex items-center gap-1" style={{ color: "var(--sage)" }}>{t("Geser")} →</span>
        </div>
        <div className="snap-x px-5">
          {STORIES.map((s, i) => (
            <div key={s.id} style={{ width: 284 }}>
              <StoryCard story={s} onOpen={onOpenStory} delay={i * 60} />
            </div>
          ))}
        </div>
      </section>

      {/* Expert Share — streamed as a swipe carousel */}
      <section className="pt-9">
        <div className="px-5 flex items-baseline justify-between mb-1">
          <h2 className="font-display" style={{ fontSize: 24, color: "var(--forest)", letterSpacing: "-.01em" }}>
            {t("Expert Share")}
          </h2>
          <span className="text-xs flex items-center gap-1" style={{ color: "var(--sage)" }}>{t("Geser")} →</span>
        </div>
        <p className="px-5 text-[13px] mb-3" style={{ color: "var(--sage)", lineHeight: 1.4 }}>
          {t("Suara pemimpin perempuan di ekonomi hijau")}
        </p>
        <div className="snap-x px-5">
          {EXPERTS.map((e, i) => (
            <div key={e.id} style={{ width: 296 }}>
              <ExpertCard expert={e} onOpen={onOpenExpert} delay={i * 60} />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing — simplified tier overview */}
      <section className="px-5 pt-10">
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="font-display" style={{ fontSize: 24, color: "var(--forest)", letterSpacing: "-.01em" }}>
            {t("Empat tingkat, satu misi")}
          </h2>
        </div>
        <p className="text-[13px] mb-3" style={{ color: "var(--sage)", lineHeight: 1.4 }}>
          {t("Diagnostik & Jalur Karierku selalu gratis. Naik tingkat saat kamu siap.")}
        </p>
        <div className="snap-x">
          {TIERS.map((tier, i) => {
            const free = tier.id === "gratis";
            const accent = tier.popular ? "var(--gold)" : free ? "var(--srijau-forest)" : tier.id === "profesional" ? "var(--srijau-wine)" : "var(--srijau-forest)";
            return (
              <button
                key={tier.id}
                onClick={onOpenCompare}
                className="card text-left p-4 anim-fade-up flex flex-col"
                style={{
                  width: 184, animationDelay: `${i * 60}ms`,
                  borderColor: tier.popular ? "var(--gold)" : "var(--mist)",
                  borderWidth: tier.popular ? 2 : 1,
                }}
              >
                {tier.popular && (
                  <div className="self-start mb-1.5" style={{ padding: "3px 8px", borderRadius: 999, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", background: "var(--gold)", color: "#3a2a10" }}>
                    {t("Paling dipilih")}
                  </div>
                )}
                <div className="font-display" style={{ fontSize: 17, color: "var(--forest)" }}>{lang === "en" ? tier.en : tier.name}</div>
                <div className="serif-accent" style={{ fontSize: 14, color: "var(--srijau-wine)", lineHeight: 1.25 }}>{lang === "en" ? tier.enBlurb : tier.blurb}</div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-display" style={{ fontSize: 22, color: "var(--forest)", letterSpacing: "-.01em" }}>
                    {free ? "Rp 0" : `Rp ${tier.pricePerMonth.toLocaleString("id-ID")}`}
                  </span>
                  {!free && <span style={{ fontSize: 11, color: "var(--sage)", fontWeight: 600 }}>/{t("bln")}</span>}
                </div>
                <div className="mt-2.5 flex flex-col gap-1.5 flex-1">
                  {tier.perks.slice(0, 3).map((p, j) => (
                    <div key={j} className="flex items-start gap-1.5 text-[11.5px]" style={{ color: "var(--ink)", lineHeight: 1.3 }}>
                      <Check size={11} color="var(--srijau-forest)" strokeWidth={3} style={{ marginTop: 2.5, flexShrink: 0 }} />
                      {trL(p, lang)}
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-[12px] flex items-center gap-1" style={{ color: accent, fontWeight: 700 }}>
                  {free ? t("Mulai gratis") : `${t("Pilih")} ${lang === "en" ? tier.en : tier.name}`} →
                </div>
              </button>
            );
          })}
        </div>
        <button onClick={onOpenCompare} className="btn btn-leaf w-full mt-4">
          {t("Bandingkan semua paket")}
        </button>
      </section>

      {/* Footer credit */}
      <section className="px-5 pt-8 pb-4">
        <div className="text-center text-[11px]" style={{ color: "var(--sage)" }}>
          Srijau · Dewi Sri ✕ Hijau · 2026
        </div>
      </section>

      {/* Sticky floating CTA — gives a persistent path back to the diagnostic
          once the hero CTA has scrolled out of view. */}
      <div
        className="absolute left-4 right-4 anim-fade-up"
        style={{
          bottom: 86, zIndex: 25,
          opacity: showSticky ? 1 : 0,
          transform: showSticky ? "translateY(0)" : "translateY(12px)",
          pointerEvents: showSticky ? "auto" : "none",
          transition: "opacity .35s ease, transform .35s ease",
        }}
      >
        <button
          onClick={onStartDiagnostic}
          className="btn btn-gold w-full"
          style={{ boxShadow: "0 16px 38px rgba(123,45,63,.4), inset 0 1px 0 rgba(255,255,255,.2)" }}
        >
          {t("Mulai cek karier — 90 detik")}
          <ArrowRight size={18} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}

// ============================ STORY DETAIL ===========================
function StoryScreen({ story: rawStory, onBack, onStartDiagnostic, onOpenStory, onHome }) {
  const t = useT();
  const story = useLocalizedStory(rawStory);
  const others = STORIES.filter(s => s.id !== story.id).slice(0, 2);
  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Kisah")} onBack={onBack} onHome={onHome} />
      <div className="relative h-56 overflow-hidden" style={{ background: story.bg }}>
        <div className="grain" style={{ position:"absolute", inset:0 }} />
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="pill pill-gold">{story.match}% match</span>
            <span className="pill" style={{ background:"rgba(251,248,240,.85)", borderColor:"transparent" }}>
              <StoryIcon name={story.icon} size={13} color="var(--forest)" /> {story.role.split("→")[1]?.trim()}
            </span>
          </div>
          <div className="text-xs uppercase tracking-wider" style={{ color: "rgba(251,248,240,.85)", fontWeight: 700 }}>
            {story.name}, {story.age} · {story.city}
          </div>
          <div className="font-display mt-1" style={{ fontSize: 24, color: "var(--cream)", lineHeight: 1.2, textWrap: "pretty" }}>
            "{story.hook}"
          </div>
        </div>
      </div>

      <article className="px-5 pt-6 flex flex-col gap-4">
        <div className="text-[12px] flex items-center gap-2" style={{ color: "var(--sage)" }}>
          <span className="flex items-center gap-1"><Clock size={12} /> 2 menit baca</span><span>·</span><span>📅 Mei 2026</span>
        </div>
        {story.body.map((p, i) => (
          <p key={i} className="anim-fade-up" style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink)", textWrap:"pretty", animationDelay: `${i * 80}ms` }}>
            {p}
          </p>
        ))}
      </article>

      {/* CTA */}
      <section className="px-5 mt-7">
        <div className="card p-5" style={{
          background: "linear-gradient(180deg, var(--gold-soft) 0%, var(--cream) 80%)",
          borderColor: "rgba(216,163,58,.35)",
        }}>
          <div className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.2 }}>
            {t("Penasaran apakah karier hijau cocok untukmu?")}
          </div>
          <p className="mt-2 text-sm" style={{ color: "var(--ink)" }}>
            {t("Cek dalam 90 detik. Tujuh pertanyaan, satu jalur yang dipersonalisasi.")}
          </p>
          <div className="mt-4">
            <GoldButton onClick={onStartDiagnostic} full>{t("Mulai cek karier")}</GoldButton>
          </div>
        </div>
      </section>

      <section className="px-5 mt-8">
        <h3 className="font-display mb-3" style={{ fontSize: 18, color: "var(--forest)" }}>{t("Kisah lain")}</h3>
        <div className="flex flex-col gap-3">
          {others.map((s, i) => <StoryCard key={s.id} story={s} onOpen={onOpenStory} delay={i * 60} />)}
        </div>
      </section>
    </div>
  );
}

// ============================ EXPERT SHARE DETAIL ===========================
function ExpertScreen({ expert, onBack, onStartDiagnostic, onOpenExpert, onHome }) {
  const t = useT();
  const lang = useLang();
  const { Check } = LucideReact;
  const role = trL(expert.role, lang);
  const field = trL(expert.field, lang);
  const hook = trL(expert.hook, lang);
  const intro = trL(expert.intro, lang);
  const takeaways = trL(expert.takeaways, lang);
  const others = EXPERTS.filter(e => e.id !== expert.id).slice(0, 2);

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Wawancara")} onBack={onBack} onHome={onHome} />

      {/* Hero */}
      <div className="relative overflow-hidden px-5 pt-6 pb-7" style={{ background: expert.bg }}>
        <div className="grain" style={{ position: "absolute", inset: 0 }} />
        <div className="relative flex items-center gap-3.5">
          <div style={{
            width: 64, height: 64, borderRadius: 20, flexShrink: 0,
            background: "rgba(255,254,250,.16)", border: "1.5px solid rgba(255,254,250,.55)",
            display: "grid", placeItems: "center",
          }}>
            <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 34, lineHeight: 1 }}>{expert.initials}</span>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "rgba(255,254,250,.82)", fontWeight: 700 }}>
              {t("Expert Share")}
            </div>
            <div className="font-display" style={{ fontSize: 24, color: "var(--ivory)", lineHeight: 1.1 }}>{expert.name}</div>
            <div className="text-[12.5px] mt-0.5" style={{ color: "rgba(255,254,250,.88)", lineHeight: 1.3 }}>
              {role} · {expert.org}
            </div>
          </div>
        </div>
        <div className="relative mt-3 flex flex-wrap gap-1.5">
          <span className="pill" style={{ background: "rgba(251,248,240,.9)", borderColor: "transparent" }}>
            <StoryIcon name={expert.icon} size={13} color="var(--srijau-forest)" /> {field}
          </span>
          <span className="pill" style={{ background: "rgba(251,248,240,.9)", borderColor: "transparent", color: "var(--srijau-wine)" }}>
            {expert.city}
          </span>
        </div>
        <div className="relative font-display mt-3" style={{ fontSize: 21, color: "var(--cream)", lineHeight: 1.25, textWrap: "pretty" }}>
          “{hook}”
        </div>
      </div>

      {/* Framing */}
      <p className="px-5 pt-5" style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--sage)", textWrap: "pretty", fontStyle: "italic" }}>
        {intro}
      </p>

      {/* Q&A */}
      <article className="px-5 pt-5 flex flex-col">
        {expert.qa.map((item, i) => {
          const q = trL(item.q, lang);
          const a = trL(item.a, lang);
          return (
            <section key={i} className="anim-fade-up" style={{ animationDelay: `${i * 70}ms`, paddingBottom: 24, marginBottom: 24, borderBottom: i < expert.qa.length - 1 ? "1px dashed var(--mist)" : "none" }}>
              <div className="flex items-start gap-3">
                <div style={{
                  width: 30, height: 30, borderRadius: 999, flexShrink: 0,
                  background: "rgba(123,45,63,.09)", border: "1px solid rgba(123,45,63,.2)",
                  display: "grid", placeItems: "center",
                }}>
                  <span className="font-display" style={{ fontSize: 14, color: "var(--srijau-wine)" }}>{i + 1}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: 18, lineHeight: 1.3, color: "var(--forest)", textWrap: "pretty" }}>
                  {q}
                </h3>
              </div>
              <div className="mt-3 flex flex-col gap-3" style={{ paddingLeft: 42 }}>
                {a.map((p, j) => (
                  <p key={j} style={{ fontSize: 15.5, lineHeight: 1.62, color: "var(--ink)", textWrap: "pretty" }}>{p}</p>
                ))}
              </div>
            </section>
          );
        })}
      </article>

      {/* Takeaways */}
      <section className="px-5">
        <div className="card p-5" style={{ background: "linear-gradient(180deg, rgba(232,200,150,.4) 0%, var(--ivory) 90%)", borderColor: "rgba(200,155,92,.4)" }}>
          <div className="text-xs uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>{t("Pelajaran untukmu")}</div>
          <div className="mt-3 flex flex-col gap-2.5">
            {takeaways.map((tk, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div style={{ width: 22, height: 22, borderRadius: 999, background: "rgba(46,105,81,.14)", display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1 }}>
                  <Check size={13} color="var(--srijau-forest)" strokeWidth={3} />
                </div>
                <div style={{ fontSize: 14.5, lineHeight: 1.45, color: "var(--ink)" }}>{tk}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 mt-7">
        <div className="card p-5" style={{ background: "linear-gradient(180deg, var(--gold-soft) 0%, var(--cream) 80%)", borderColor: "rgba(216,163,58,.35)" }}>
          <div className="font-display" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.2 }}>
            {t("Terinspirasi? Temukan jalur hijaumu sendiri.")}
          </div>
          <p className="mt-2 text-sm" style={{ color: "var(--ink)" }}>
            {t("Cek dalam 90 detik. Tujuh pertanyaan, satu jalur yang dipersonalisasi.")}
          </p>
          <div className="mt-4">
            <GoldButton onClick={onStartDiagnostic} full>{t("Mulai cek karier")}</GoldButton>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="px-5 mt-8">
          <h3 className="font-display mb-3" style={{ fontSize: 18, color: "var(--forest)" }}>{t("Pakar lain")}</h3>
          <div className="flex flex-col gap-3">
            {others.map((e, i) => <ExpertCard key={e.id} expert={e} onOpen={onOpenExpert} delay={i * 60} />)}
          </div>
        </section>
      )}
    </div>
  );
}

// ============================ DIAGNOSTIC ===========================
function DiagnosticScreen({ onClose, onComplete }) {
  const t = useT();
  const KEY = "srijau_diagnostic_progress";
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [recover, setRecover] = useState(null); // { step, answers } when saved progress found
  const [confirmExit, setConfirmExit] = useState(false);
  const q = DIAGNOSTIC[step];                // canonical (ID) — answer keys
  const qShow = useLocalizedDiagnostic(step); // display copy

  // On mount: look for saved in-progress state.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved.step === "number" && saved.step > 0) setRecover(saved);
      }
    } catch (e) {}
  }, []);

  // Auto-save every change (Fix 1.1 — stability / recovery). Never write the
  // empty initial state (would clobber a saved session before recovery offer).
  useEffect(() => {
    if (recover) return;
    if (step === 0 && Object.keys(answers).length === 0) return;
    try { localStorage.setItem(KEY, JSON.stringify({ step, answers })); } catch (e) {}
  }, [step, answers, recover]);

  function clearSaved() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function finish(next) { clearSaved(); onComplete(next); }

  const value = answers[q.key];
  const isMulti = q.multi;
  const canNext = isMulti ? Array.isArray(value) && value.length > 0 : value != null;

  function pick(idOpt) {
    if (isMulti) {
      const cur = new Set(answers[q.key] || []);
      cur.has(idOpt) ? cur.delete(idOpt) : cur.add(idOpt);
      setAnswers({ ...answers, [q.key]: Array.from(cur) });
    } else {
      const next = { ...answers, [q.key]: idOpt };
      setAnswers(next);
      setTimeout(() => {
        if (step < DIAGNOSTIC.length - 1) setStep(step + 1);
        else finish(next);
      }, 220);
    }
  }

  function onNext() {
    if (step < DIAGNOSTIC.length - 1) setStep(step + 1);
    else finish(answers);
  }

  function goBack() {
    if (step > 0) setStep(step - 1);     // back keeps state intact
    else if (Object.keys(answers).length > 0) setConfirmExit(true);
    else onClose();
  }

  function requestClose() {
    if (Object.keys(answers).length > 0 && step < DIAGNOSTIC.length - 1) setConfirmExit(true);
    else onClose();
  }

  // ---- Recovery banner ----
  if (recover) {
    return (
      <div className="flex flex-col h-full items-center justify-center px-6" style={{ background: "var(--cream)" }}>
        <div className="card p-6 w-full" style={{ maxWidth: 340, borderLeft: "3px solid var(--leaf)", background: "var(--cream)" }}>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>{t("Selamat datang kembali")}</div>
          <h2 className="font-display mt-1.5" style={{ fontSize: 21, color: "var(--forest)", lineHeight: 1.2 }}>
            {t("Kami simpan progresmu sebelumnya.")}
          </h2>
          <p className="mt-2 text-sm" style={{ color: "var(--ink)" }}>
            {t("Lanjut dari Step")} {recover.step + 1}?
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <GoldButton full onClick={() => { setAnswers(recover.answers || {}); setStep(recover.step || 0); setRecover(null); }}>
              {t("Lanjutkan")}
            </GoldButton>
            <button onClick={() => { clearSaved(); setRecover(null); setStep(0); setAnswers({}); }} className="btn btn-ghost w-full">
              {t("Mulai ulang")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "var(--cream)" }}>
      {/* Top: back (ChevronLeft) + grains + close */}
      <div className="px-4 pt-4 pb-3 flex items-center justify-between gap-2" style={{ background: "var(--paper)" }}>
        <button onClick={goBack} style={{ color: "var(--ink)", padding: 4 }} aria-label={t("Kembali")}>
          <ChevronLeft size={24} />
        </button>
        <GrainProgress total={DIAGNOSTIC.length} current={step} />
        <button onClick={requestClose} style={{ color: "var(--sage)", padding: 4 }}>
          <X size={20} />
        </button>
      </div>
      <div className="px-5 text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700, background: "var(--paper)", paddingBottom: 10 }}>
        {t("Pertanyaan")} {step + 1} {t("dari")} {DIAGNOSTIC.length}
      </div>

      {/* Question */}
      <div key={step} className="flex-1 px-5 pt-5 anim-fade-up scroll-area">
        {/* Fix 2.2 — no-login clarity strip (first step only) */}
        {step === 0 && (
          <div className="mb-5 p-3.5" style={{ background: "var(--cream)", borderLeft: "3px solid var(--leaf)", borderRadius: 12, border: "1px solid var(--mist)" }}>
            <p className="text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>
              {t("Diagnostik ini bisa diisi tanpa daftar. Kami simpan jawabanmu sementara di browser kamu — kalau mau simpan permanen dan akses dari device lain, kamu bisa daftar di akhir.")}
            </p>
          </div>
        )}
        <h2 className="font-display" style={{ fontSize: 28, color: "var(--forest)", lineHeight: 1.2, letterSpacing: "-.01em", textWrap:"balance" }}>
          {qShow.q}
        </h2>
        {qShow.helper && (
          <p className="mt-2 text-sm" style={{ color: "var(--sage)" }}>{qShow.helper}</p>
        )}

        <div className="mt-6 flex flex-col gap-2.5 pb-32">
          {q.options.map((idOpt, i) => {
            const displayOpt = qShow.options[i] || idOpt;
            const selected = isMulti ? (value || []).includes(idOpt) : value === idOpt;
            return (
              <button
                key={idOpt}
                onClick={() => pick(idOpt)}
                className="text-left flex items-center justify-between"
                style={{
                  padding: "16px 18px",
                  background: selected ? "var(--forest)" : "var(--cream)",
                  color: selected ? "var(--cream)" : "var(--ink)",
                  border: `1.5px solid ${selected ? "var(--forest)" : "var(--mist)"}`,
                  borderRadius: 16,
                  fontSize: 16,
                  fontWeight: 500,
                  transition: "all .18s ease",
                }}
              >
                <span>{displayOpt}</span>
                {selected && (isMulti
                  ? <Check size={18} color="var(--gold)" />
                  : <ChevronRight size={18} color="var(--gold)" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom: Lanjut anchored bottom-right (multi-select / final step) */}
      <div
        className="px-5 py-4 flex items-center justify-end gap-3"
        style={{
          position: "absolute", left: 0, right: 0, bottom: 0,
          background: "linear-gradient(180deg, rgba(251,248,240,0) 0%, var(--cream) 40%)",
        }}
      >
        {isMulti || step === DIAGNOSTIC.length - 1 ? (
          <GoldButton onClick={canNext ? onNext : undefined}>
            {step === DIAGNOSTIC.length - 1 ? t("Lihat Jalur Karierku") : t("Lanjut")}
          </GoldButton>
        ) : (
          <span className="text-xs" style={{ color: "var(--sage)" }}>{t("Pilih untuk lanjut →")}</span>
        )}
      </div>

      {/* Exit confirm (Fix 1.1) */}
      {confirmExit && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(26,22,18,.4)" }}>
          <div className="w-full anim-fade-up" style={{ background: "var(--cream)", borderRadius: "24px 24px 0 0", padding: "24px 20px calc(24px + env(safe-area-inset-bottom))" }}>
            <h3 className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>{t("Keluar dari form?")}</h3>
            <p className="mt-1.5 text-sm" style={{ color: "var(--ink)" }}>{t("Progres yang belum disimpan akan hilang.")}</p>
            <div className="mt-5 flex gap-2.5">
              <button onClick={() => setConfirmExit(false)} className="btn btn-ghost flex-1">{t("Batal")}</button>
              <button onClick={() => { setConfirmExit(false); onClose(); }} className="btn flex-1" style={{ background: "var(--srijau-wine)", color: "var(--ivory)" }}>{t("Keluar form")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================ PATHWAY ===========================
function PathwayScreen({ pathway: rawPathway, name="Dewi", onPrimary, onSave, onClose }) {
  const t = useT();
  const pathway = useLocalizedPathway(rawPathway);
  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header
        title={t("Jalur Karierku")}
        onBack={onClose}
        right={<button onClick={onSave} style={{ color: "var(--leaf)" }} className="p-1"><Bookmark size={20} /></button>}
      />

      {/* Hero with match ring */}
      <section className="relative px-5 pt-6 pb-7 text-center overflow-hidden">
        <div className="blob" style={{
          width: 320, height: 280, top: -60, left: "50%", marginLeft: -160,
          background: "radial-gradient(circle, rgba(216,163,58,.28), transparent 70%)",
        }} />
        <div className="relative">
          <div className="text-xs uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Jalur Karierku")}
          </div>
          <div className="mt-4 flex justify-center anim-scale-in">
            <div className="match-ring" style={{ "--p": pathway.match }}>
              <div className="inner">
                <div className="font-display" style={{ fontSize: 42, lineHeight: 1, color: "var(--forest)" }}>
                  {pathway.match}<span style={{ fontSize: 22, color: "var(--clay)" }}>%</span>
                </div>
                <div className="text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--sage)", fontWeight: 700 }}>
                  {t("match")}
                </div>
              </div>
            </div>
          </div>
          <h1 className="font-display mt-4" style={{ fontSize: 26, color: "var(--forest)", lineHeight: 1.15, letterSpacing: "-.01em", textWrap:"balance" }}>
            {pathway.title}
          </h1>
          <div className="flex flex-wrap gap-1.5 justify-center mt-3">
            {pathway.badges.map((b) => <span key={b} className="pill pill-leaf">{b}</span>)}
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs" style={{ color: "var(--clay)", fontWeight: 600 }}>
            <Users size={13} /> {pathway.proof}
          </div>
        </div>
      </section>

      {/* Have / Need */}
      <section className="px-5 flex flex-col gap-3">
        <div className="card p-4">
          <div className="text-xs uppercase tracking-wider mb-2.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Kamu sudah punya")}
          </div>
          <div className="flex flex-col gap-2">
            {pathway.have.map((h) => (
              <div key={h} className="flex items-start gap-2.5">
                <div style={{
                  width: 22, height: 22, borderRadius: 999, background: "rgba(46,107,79,.15)",
                  display: "grid", placeItems: "center", flexShrink: 0,
                }}>
                  <Check size={14} color="var(--leaf)" strokeWidth={3} />
                </div>
                <div className="text-sm" style={{ color: "var(--ink)" }}>{h}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-4">
          <div className="text-xs uppercase tracking-wider mb-2.5" style={{ color: "var(--clay)", fontWeight: 700 }}>
            {t("Kamu perlu")}
          </div>
          <div className="flex flex-col gap-2.5">
            {pathway.need.map((n) => (
              <div key={n.label} className="flex items-start gap-2.5">
                <div className="grain-dot filled" style={{ flexShrink: 0, marginTop: 2 }} />
                <div className="flex-1">
                  <div className="text-sm" style={{ color: "var(--ink)", fontWeight: 600 }}>{n.label}</div>
                  {n.note && (
                    <div className="text-xs mt-0.5" style={{ color: "var(--clay)", fontWeight: 600 }}>
                      ✓ {n.note}
                    </div>
                  )}
                </div>
                {n.funded && <span className="pill pill-gold" style={{ fontSize: 10 }}>{t("Didanai")}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="px-5 mt-6 flex flex-col gap-2.5">
        {/* Concrete "Langkah pertama" preview */}
        {(() => {
          const ns = rawPathway.nextStep;
          const item =
            ns?.kind === "course" ? COURSES.find(c => c.id === ns.id) :
            ns?.kind === "job"    ? JOBS.find(j => j.id === ns.id) :
            null;
          if (!item) return null;
          const isCourse = ns.kind === "course";
          return (
            <div
              className="card p-3.5 flex items-center gap-3"
              style={{
                borderColor: "rgba(216,163,58,.4)",
                background: "linear-gradient(180deg, rgba(240,221,168,.35) 0%, var(--cream) 90%)",
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                background: "var(--gold)", color: "#2A1E07",
                display: "grid", placeItems: "center",
              }}>
                {isCourse ? <GraduationCap size={18} strokeWidth={2.2} /> : <Briefcase size={18} strokeWidth={2.2} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
                  {t("Langkah pertama")}
                </div>
                <div className="text-sm mt-0.5" style={{ color: "var(--forest)", fontWeight: 700, lineHeight: 1.2 }}>
                  {item.title}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--ink)" }}>
                  {isCourse ? `${item.weeks} · ${item.price}` : `${item.org} · ${item.city}`}
                </div>
              </div>
            </div>
          );
        })()}

        <GoldButton onClick={onPrimary} full>{t("Mulai langkah pertama")}</GoldButton>
        <GhostButton onClick={onSave} full>{t("Simpan & ingatkan saya")}</GhostButton>
      </section>

      <div className="px-5 text-center mt-5 text-[11px]" style={{ color: "var(--sage)" }}>
        {t("Kami menghormati pilihanmu. Tidak ada penilaian, tidak ada gerbang.")}
      </div>
    </div>
  );
}

// ============================ MOCK LOGIN ===========================
function LoginSheet({ onClose, onSaved }) {
  const t = useT();
  return (
    <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(22,36,30,.45)" }}>
      <div className="anim-fade-up w-full p-5 pb-7" style={{
        background: "var(--cream)",
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow: "0 -10px 40px rgba(22,64,46,.20)"
      }}>
        <div className="flex justify-center mb-2">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="text-center">
          <Bookmark size={28} color="var(--gold)" style={{ margin: "0 auto" }} />
          <h2 className="font-display mt-2" style={{ fontSize: 22, color: "var(--forest)" }}>{t("Simpan Jalur Karierku")}</h2>
          <p className="text-sm mt-1" style={{ color: "var(--sage)", textWrap: "pretty" }}>
            {t("Satu ketuk untuk menyimpan dan menerima pengingat lembut.")}
          </p>
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          <button onClick={onSaved} className="btn btn-whatsapp" style={{ borderRadius: 14, fontSize: 15 }}>
            <MessageCircle size={18} /> {t("Lanjut dengan WhatsApp")}
          </button>
          <button onClick={onSaved} className="btn" style={{ background: "white", color: "var(--ink)", border: "1px solid var(--mist)" }}>
            <span style={{
              width: 18, height: 18, borderRadius: 999,
              background: "conic-gradient(from -45deg, #4285F4, #34A853, #FBBC05, #EA4335, #4285F4)",
            }} /> {t("Lanjut dengan Google")}
          </button>
          <button onClick={onClose} className="text-sm mt-1" style={{ color: "var(--sage)", fontWeight: 600 }}>
            {t("Nanti saja")}
          </button>
        </div>
        <div className="mt-4 text-center text-[11px]" style={{ color: "var(--sage)", lineHeight: 1.4 }}>
          {t("Akun hanya untuk menyimpan jalurmu.")} <br/>
          {t("Tidak ada spam, tidak ada penilaian, data tidak dijual.")}
        </div>
      </div>
    </div>
  );
}

// ============================ MY JOURNEY ===========================
function JourneyScreen({ pathway: rawPathway, name, progress, onAct, onCheckIn, outcomeAsked, onOpenOpps,
                         tierId, lang, onOpenMatch, onLockedMatch, onOpenResults, onTool, onOpenRaport, onOpenEco }) {
  const t = useT();
  const pathway = useLocalizedPathway(rawPathway);
  const tier = tierById(tierId || "gratis");
  const isPaid = tier.id !== "gratis";
  // progress = 0..3 steps unlocked
  const steps = [
    { label: pathway.need[0]?.label || t("Kursus pertama"), kind: "course", icon: "GraduationCap" },
    { label: t("Sertifikasi & portofolio kecil"), kind: "cert", icon: "Award" },
    { label: t("3 lowongan dicocokkan"), kind: "jobs", icon: "Briefcase" },
  ];

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Perjalananku")} right={<Bell size={18} color="var(--sage)" />} />

      {/* Greeting + tier strip */}
      <section className="px-5 pt-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>
              {t("Selamat datang kembali")}
            </div>
            <h1 className="font-display mt-1" style={{ fontSize: 26, color: "var(--forest)", letterSpacing: "-.01em" }}>
              {t("Halo,")} {name}.
            </h1>
          </div>
          <span className="pill" style={{
            fontSize: 11, flexShrink: 0, marginTop: 4,
            background: isPaid ? "var(--gradient-srijau)" : "var(--ivory)",
            color: isPaid ? "var(--ivory)" : "var(--forest)",
            borderColor: isPaid ? "transparent" : "var(--mist)",
          }}>
            {isPaid && <Crown size={11} />}{lang === "en" ? tier.en : tier.name}
          </span>
        </div>
      </section>

      {/* Raport Srijau strip — always visible, opens N20 */}
      <section className="px-5 mt-4">
        <RaportStrip tierId={tierId} lang={lang} onOpen={onOpenRaport} />
      </section>

      {/* EcoPulse strip — Profesional only (support, not a CTA) */}
      {tierId === "profesional" && (
        <section className="px-5 mt-3">
          <EcoBerandaStrip
            lang={lang}
            onOpen={() => onOpenEco()}
            onReport={() => onOpenEco("report")}
            onAction={() => onOpenEco("action")}
          />
        </section>
      )}

      {/* Quick-action tools — tier-aware, locked ones open a paywall */}
      <section className="px-5 mt-4">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Alat bantumu")}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { key: "assistant", label: t("Tanya Asisten"), Icon: Bot, cap: "ai_assistant" },
            { key: "cv",        label: t("Siapkan CV"),    Icon: FileText, cap: "cv_review" },
            { key: "mentor",    label: t("Pesan Mentor"),  Icon: Users, cap: "group_mentor" },
            { key: "interview", label: t("Latihan Interview"), Icon: Mic, cap: "mock_interview" },
          ].map(({ key, label, Icon, cap }) => {
            const locked = cap && !tierHasCap(tierId, cap);
            return (
              <button key={key} onClick={() => onTool(key)} className="card flex flex-col items-center gap-1.5 py-3 px-1 relative" style={{ background: "var(--ivory)" }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10,
                  background: locked ? "var(--sand)" : "rgba(123,45,63,.08)",
                  color: locked ? "var(--sage)" : "var(--srijau-wine)",
                  display: "grid", placeItems: "center",
                }}>
                  <Icon size={17} />
                </div>
                <span className="text-[10.5px] text-center leading-tight" style={{ color: locked ? "var(--sage)" : "var(--forest)", fontWeight: 600 }}>{label}</span>
                {locked && (
                  <div className="absolute" style={{ top: 6, right: 6 }}>
                    <Lock size={11} color="var(--sage)" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved pathway summary */}
      <section className="px-5 mt-5">
        <div className="card p-4" style={{
          background: "linear-gradient(180deg, var(--cream) 0%, rgba(240,221,168,.4) 100%)",
        }}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
                {t("Jalur Karierku")}
              </div>
              <div className="font-display mt-1" style={{ fontSize: 18, color: "var(--forest)", lineHeight: 1.2 }}>
                {pathway.title}
              </div>
            </div>
            <div className="text-right">
              <div className="font-display" style={{ fontSize: 22, color: "var(--clay)", lineHeight: 1 }}>
                {pathway.match}<span style={{ fontSize: 12, color: "var(--sage)" }}>%</span>
              </div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)" }}>{t("match")}</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>
              {t("Progress")}
            </div>
            <GrainProgress total={steps.length} current={progress} />
            <div className="text-xs mt-1.5" style={{ color: "var(--sage)" }}>
              {progress} {t("dari")} {steps.length} {t("langkah selesai")}
            </div>
          </div>
        </div>
      </section>

      {/* Steps list */}
      <section className="px-5 mt-5">
        <div className="text-xs uppercase tracking-wider mb-2.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Rencana langkahmu")}
        </div>
        <div className="flex flex-col gap-2.5">
          {steps.map((s, i) => {
            const done = i < progress;
            const current = i === progress;
            const locked = i > progress;
            return (
              <div
                key={i}
                className="card p-4 flex items-center gap-3"
                style={{
                  borderColor: current ? "rgba(216,163,58,.55)" : "var(--mist)",
                  background: current ? "var(--cream)" : (done ? "rgba(46,107,79,.06)" : "var(--cream)"),
                  opacity: locked ? 0.55 : 1,
                }}
              >
                <div className={current ? "seed-pulse" : ""} style={{
                  width: 38, height: 38, borderRadius: 999, flexShrink: 0,
                  display: "grid", placeItems: "center",
                  background: done ? "var(--leaf)" : current ? "var(--gold)" : "var(--mist)",
                  color: done || current ? "var(--cream)" : "var(--sage)",
                }}>
                  {done ? <Check size={18} strokeWidth={3} />
                    : locked ? <Lock size={15} />
                    : <Sparkles size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-wider" style={{
                    color: current ? "var(--clay)" : "var(--sage)", fontWeight: 700,
                  }}>
                    {done ? t("Selesai") : current ? t("Langkah berikutnya") : `${t("Langkah")} ${i + 1}`}
                  </div>
                  <div className="text-sm mt-0.5" style={{ color: "var(--ink)", fontWeight: 600, textWrap:"pretty" }}>
                    {s.label}
                  </div>
                </div>
                {current && (
                  <button
                    onClick={onAct}
                    className="btn btn-gold"
                    style={{ padding: "10px 14px", fontSize: 13, borderRadius: 12 }}
                  >
                    {t("Mulai")} <ArrowRight size={14} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Outcome check-in */}
      {progress >= 1 && !outcomeAsked && (
        <section className="px-5 mt-5">
          <div className="card p-4" style={{
            background: "linear-gradient(180deg, rgba(194,106,69,.10) 0%, var(--cream) 90%)",
            borderColor: "rgba(194,106,69,.30)",
          }}>
            <div className="flex items-start gap-3">
              <Heart size={20} color="var(--clay)" />
              <div className="flex-1">
                <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>
                  {t("Bagaimana kabarmu sejauh ini?")}
                </div>
                <div className="text-sm mt-0.5" style={{ color: "var(--ink)" }}>
                  {t("Sudah daftar kursus, mulai magang, atau diterima kerja? Centang yang sudah.")}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {["Daftar kursus", "Mulai magang", "Diterima kerja", "Belum, butuh bantuan"].map((opt) => (
                    <button key={opt} onClick={() => onCheckIn(opt)} className="pill" style={{
                      background: opt === "Belum, butuh bantuan" ? "transparent" : "var(--forest)",
                      color: opt === "Belum, butuh bantuan" ? "var(--leaf)" : "var(--cream)",
                      borderColor: opt === "Belum, butuh bantuan" ? "var(--leaf)" : "var(--forest)",
                    }}>
                      {t(opt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Matchmaking — active for Akselerasi+, locked teaser otherwise */}
      <MatchmakingSection
        tierId={tierId}
        lang={lang}
        onOpenMatch={onOpenMatch}
        onLocked={onLockedMatch}
      />

      {/* Hasil & Validasi entry */}
      <section className="px-5 mt-5">
        <button
          onClick={onOpenResults}
          className="card w-full p-4 flex items-center justify-between"
          style={{
            background: "linear-gradient(180deg, rgba(46,105,81,.07) 0%, var(--ivory) 85%)",
            borderColor: "rgba(46,105,81,.22)",
          }}
        >
          <div className="text-left flex items-center gap-3">
            <div style={{
              width: 38, height: 38, borderRadius: 11, flexShrink: 0,
              background: "var(--srijau-forest)", color: "var(--ivory)",
              display: "grid", placeItems: "center",
            }}>
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-forest)", fontWeight: 700 }}>
                {t("North Star")}
              </div>
              <div className="font-display mt-0.5" style={{ fontSize: 15, color: "var(--forest)" }}>
                {t("Hasil & Validasi")}
              </div>
            </div>
          </div>
          <ChevronRight size={20} color="var(--srijau-forest)" />
        </button>
      </section>

      {/* Quick link to opportunities */}
      <section className="px-5 mt-5">
        <button
          onClick={onOpenOpps}
          className="card w-full p-4 flex items-center justify-between"
          style={{ borderStyle: "dashed", background: "transparent" }}
        >
          <div className="text-left">
            <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>
              {t("Telusuri lainnya")}
            </div>
            <div className="font-display mt-0.5" style={{ fontSize: 15, color: "var(--forest)" }}>
              {t("Lowongan & kursus lain")}
            </div>
          </div>
          <Compass size={20} color="var(--leaf)" />
        </button>
      </section>
    </div>
  );
}

// ============================ OPPORTUNITIES ===========================
const OPPS_FILTER_DEFAULT = { workType: "Semua", commitment: "Semua", level: "Semua", mature40: false };
function loadOppsFilters() {
  try { const s = localStorage.getItem("srijau_opps_filters"); if (s) return { ...OPPS_FILTER_DEFAULT, ...JSON.parse(s) }; } catch (e) {}
  return { ...OPPS_FILTER_DEFAULT };
}

function OppsScreen({ onOpenJob, onOpenCourse }) {
  const t = useT();
  const [view, setView] = useState("jobs"); // jobs | courses
  const [filters, setFilters] = useState(loadOppsFilters);

  useEffect(() => {
    try { localStorage.setItem("srijau_opps_filters", JSON.stringify(filters)); } catch (e) {}
  }, [filters]);

  function setF(key, val) { setFilters(f => ({ ...f, [key]: val })); }
  const dirty = filters.workType !== "Semua" || filters.commitment !== "Semua" || filters.level !== "Semua" || filters.mature40;

  const filteredJobs = useMemo(() => JOBS.filter(j =>
    (filters.workType === "Semua" || j.workType === filters.workType) &&
    (filters.commitment === "Semua" || j.commitment === filters.commitment) &&
    (filters.level === "Semua" || j.level === filters.level) &&
    (!filters.mature40 || j.mature40)
  ), [filters]);

  const groups = [
    { label: t("Tipe kerja"), key: "workType", opts: ["Semua", "Remote", "Hybrid", "On-site"] },
    { label: t("Komitmen"), key: "commitment", opts: ["Semua", "Penuh waktu", "Paruh waktu", "Freelance", "Kontrak"] },
    { label: t("Tingkat"), key: "level", opts: ["Semua", "Pemula", "Menengah", "Senior"] },
  ];

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Peluang")} right={<Filter size={18} color="var(--sage)" />} />

      {/* tabs */}
      <div className="px-5 pt-3">
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          padding: 4, background: "var(--paper)", borderRadius: 14, border: "1px solid var(--mist)",
        }}>
          {[
            { k: "jobs", label: `${t("Lowongan")} · ${JOBS.length}` },
            { k: "courses", label: `${t("Kursus")} · ${COURSES.length}` },
          ].map((tab) => (
            <button
              key={tab.k}
              onClick={() => setView(tab.k)}
              style={{
                padding: "10px 8px", borderRadius: 10,
                fontSize: 13, fontWeight: 600,
                background: view === tab.k ? "var(--cream)" : "transparent",
                color: view === tab.k ? "var(--forest)" : "var(--sage)",
                boxShadow: view === tab.k ? "0 2px 8px rgba(22,64,46,.06)" : "none",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters — jobs only */}
      {view === "jobs" && (
        <div className="px-5 pt-4 flex flex-col gap-3">
          {groups.map((g) => (
            <div key={g.key}>
              <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>{g.label}</div>
              <div className="flex flex-wrap gap-2">
                {g.opts.map((o) => (
                  <ConstraintPill key={o} label={t(o)} active={filters[g.key] === o} onClick={() => setF(g.key, o)} />
                ))}
              </div>
            </div>
          ))}
          <div>
            <div className="text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>{t("Usia ramah")}</div>
            <div className="flex flex-wrap items-center gap-2">
              <ConstraintPill label={t("Semua")} active={!filters.mature40} onClick={() => setF("mature40", false)} />
              <ConstraintPill label={t("Ramah usia matang (40+)")} active={filters.mature40} onClick={() => setF("mature40", true)} />
              {dirty && (
                <button onClick={() => setFilters({ ...OPPS_FILTER_DEFAULT })} className="text-xs ml-auto" style={{ color: "var(--clay)", fontWeight: 600 }}>
                  {t("Hapus filter")}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* List */}
      <div className="px-5 mt-5 flex flex-col gap-3">
        {view === "jobs" ? (
          filteredJobs.length === 0 ? (
            <EmptyState label={t("Belum ada lowongan yang cocok dengan filtermu.")} />
          ) : filteredJobs.map((j) => <JobCard key={j.id} job={j} onOpen={() => onOpenJob(j)} />)
        ) : (
          COURSES.map((c) => <CourseCard key={c.id} course={c} onOpen={() => onOpenCourse(c)} />)
        )}
      </div>
    </div>
  );
}

function EmptyState({ label }) {
  return (
    <div className="card p-6 text-center" style={{ background: "transparent", borderStyle: "dashed" }}>
      <div className="text-sm" style={{ color: "var(--sage)" }}>{label}</div>
    </div>
  );
}

// ============================ OPPORTUNITY DETAIL SHEET ===========================
function OppDetailSheet({ kind, item, onClose, onAct }) {
  const t = useT();
  if (!item) return null;
  const isCourse = kind === "course";
  const ctaLabel = isCourse ? t("Daftar sekarang") : t("Lamar sekarang");
  const meta = isCourse
    ? `${item.weeks} · ${item.price}`
    : `${item.org} · ${item.city}`;
  return (
    <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(22,36,30,.45)" }}>
      <div
        className="anim-fade-up w-full"
        style={{
          background: "var(--cream)",
          borderTopLeftRadius: 28, borderTopRightRadius: 28,
          boxShadow: "0 -10px 40px rgba(22,64,46,.20)",
          maxHeight: "82%", overflowY: "auto",
        }}
      >
        <div className="flex justify-center pt-3 pb-1">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="px-5 pt-3 pb-4 flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
              {isCourse ? t("Kursus") : t("Lowongan")}
            </div>
            <h2 className="font-display mt-1" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.2, letterSpacing:"-.01em" }}>
              {item.title}
            </h2>
            <div className="text-sm mt-1 flex items-center gap-1.5" style={{ color: "var(--leaf)" }}>
              {isCourse ? <Clock size={14} /> : <MapPin size={14} />} {meta}
            </div>
          </div>
          {!isCourse && (
            <div className="text-right" style={{ flexShrink: 0 }}>
              <div className="font-display" style={{ fontSize: 26, color: "var(--clay)", lineHeight: 1 }}>
                {item.match}<span style={{ fontSize: 14, color: "var(--sage)" }}>%</span>
              </div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)" }}>{t("match")}</div>
            </div>
          )}
          <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-1 -mt-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => <ConstraintTag key={tag} label={t(tag)} />)}
        </div>

        {/* "Why you" — a tiny matching rationale */}
        <div className="px-5 mt-4">
          <div className="card p-3.5" style={{ background: "rgba(46,107,79,.06)", borderColor: "rgba(46,107,79,.18)" }}>
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>
              {t("Kenapa cocok untukmu")}
            </div>
            <ul className="mt-1.5 flex flex-col gap-1.5">
              {(item.tags.includes("Pemula") || isCourse) && (
                <li className="text-sm flex items-start gap-2" style={{ color: "var(--ink)" }}>
                  <Check size={14} color="var(--leaf)" style={{ marginTop: 3, flexShrink: 0 }} />
                  {t("Ramah pemula — tidak perlu pengalaman sebelumnya")}
                </li>
              )}
              {item.tags.includes("Didanai") && (
                <li className="text-sm flex items-start gap-2" style={{ color: "var(--ink)" }}>
                  <Check size={14} color="var(--leaf)" style={{ marginTop: 3, flexShrink: 0 }} />
                  {t("Pendanaan tersedia — biaya tidak jadi penghalang")}
                </li>
              )}
              {(item.tags.includes("Remote") || item.tags.includes("Fleksibel")) && (
                <li className="text-sm flex items-start gap-2" style={{ color: "var(--ink)" }}>
                  <Check size={14} color="var(--leaf)" style={{ marginTop: 3, flexShrink: 0 }} />
                  {t("Hormati realitasmu — bisa dikerjakan jarak jauh / fleksibel")}
                </li>
              )}
              <li className="text-sm flex items-start gap-2" style={{ color: "var(--ink)" }}>
                <Check size={14} color="var(--leaf)" style={{ marginTop: 3, flexShrink: 0 }} />
                {t("Selaras dengan jalur karier kamu")}
              </li>
            </ul>
          </div>
        </div>

        <div className="px-5 mt-4 text-xs flex items-center gap-1.5" style={{ color: "var(--clay)", fontWeight: 600 }}>
          <Users size={13} /> {isCourse ? t("214 perempuan mendaftar bulan ini") : t("12 lamaran masuk minggu ini")}
        </div>

        {/* Single gold CTA */}
        <div className="px-5 mt-4 pb-7 flex flex-col gap-2.5">
          <GoldButton onClick={onAct} full>{ctaLabel}</GoldButton>
          <button onClick={onClose} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>
            {t("Simpan untuk nanti")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================ IMPACT DASHBOARD ===========================
function ImpactScreen({ onBack, onOpenOps }) {
  const t = useT();
  const max = FUNNEL[0].value;
  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Dampak Srijau")} onBack={onBack} />
      <section className="px-5 pt-5">
        <div className="text-xs uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
          {t("Untuk mitra & juri")}
        </div>
        <h1 className="font-display mt-1" style={{ fontSize: 26, color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.15 }}>
          {t("Kami melaporkan")} <em style={{ color: "var(--clay)", fontStyle: "italic" }}>{t("hasil nyata")}</em>{t(", bukan klik.")}
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--ink)" }}>
          {t("Funnel konversi 30 hari terakhir. Setiap titik drop-off adalah hipotesis yang sedang kami uji.")}
        </p>
      </section>

      <section className="px-5 mt-6 flex flex-col gap-3">
        {FUNNEL.map((f, i) => {
          const w = (f.value / max) * 100;
          const prev = i > 0 ? FUNNEL[i - 1].value : null;
          const conv = prev ? Math.round((f.value / prev) * 100) : null;
          return (
            <div key={f.key} className="anim-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="flex items-baseline justify-between mb-1">
                <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>
                  {t(f.stage)}
                </div>
                <div className="font-display" style={{ fontSize: 18, color: "var(--forest)", letterSpacing: "-.01em" }}>
                  {f.value.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="funnel-bar" style={{
                height: 14, borderRadius: 999, background: "var(--mist)", overflow: "hidden",
              }}>
                <span style={{
                  display:"block", height:"100%", "--w": `${w}%`,
                  background: f.key === "outcome"
                    ? "linear-gradient(90deg, var(--gold) 0%, var(--clay) 100%)"
                    : "linear-gradient(90deg, var(--leaf) 0%, var(--forest) 100%)",
                  borderRadius: 999,
                }} />
              </div>
              {conv != null && (
                <div className="text-[11px] mt-1" style={{ color: "var(--sage)" }}>
                  {conv}% {t("lanjut dari tahap sebelumnya")}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section className="px-5 mt-7">
        <div className="card p-4" style={{ background: "var(--forest)", borderColor: "transparent" }}>
          <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--gold-soft)", fontWeight: 700 }}>
            {t("North Star")}
          </div>
          <div className="font-display mt-1" style={{ fontSize: 30, color: "var(--gold)", lineHeight: 1, letterSpacing: "-.01em" }}>
            168 {t("perempuan")}
          </div>
          <div className="text-sm mt-1.5" style={{ color: "var(--cream)" }}>
            {t("mendapat outcome hijau terverifikasi tahun ini — pekerjaan, sertifikasi, atau bisnis dimulai.")}
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Tahap funnel yang sedang dites")}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Awareness", "Engagement", "Consideration", "Activation", "Action", "Outcome", "Advocacy"].map((s, i) => (
            <span key={s} className="pill" style={{
              background: i === 4 ? "var(--gold-soft)" : "var(--cream)",
              borderColor: i === 4 ? "rgba(216,163,58,.5)" : "var(--mist)",
            }}>
              {i + 1}. {t(s)}
            </span>
          ))}
        </div>
        <div className="mt-3 text-xs" style={{ color: "var(--sage)" }}>
          {t("Fokus bulan ini: tingkatkan Activation → Action dari 40% ke 50% dengan nudge WhatsApp 5 hari.")}
        </div>
      </section>

      {/* Entry to the value-stream / flow dashboard */}
      {onOpenOps && (
        <section className="px-5 mt-6">
          <button
            onClick={onOpenOps}
            className="card w-full p-4 flex items-center justify-between anim-fade-up"
            style={{
              background: "linear-gradient(180deg, rgba(240,221,168,.30) 0%, var(--cream) 85%)",
              borderColor: "rgba(216,163,58,.4)",
            }}
          >
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
                {t("Analisis operasi")}
              </div>
              <div className="font-display mt-0.5" style={{ fontSize: 16, color: "var(--forest)" }}>
                {t("Lihat aliran nilai 10 tahap")}
              </div>
              <div className="text-xs mt-0.5" style={{ color: "var(--sage)" }}>
                {t("Lead time · throughput · cycle time · bottleneck")}
              </div>
            </div>
            <ChevronRight size={20} color="var(--clay)" />
          </button>
        </section>
      )}
    </div>
  );
}

Object.assign(window, {
  HomeScreen, StoryScreen, ExpertScreen, DiagnosticScreen, PathwayScreen,
  LoginSheet, JourneyScreen, OppsScreen, ImpactScreen, OppDetailSheet,
  ProfileScreen, EditProfileSheet, SubscriptionSheet, CancelSubSheet,
});

// ============================ PROFILE ===========================
function ProfileScreen({ profile, lang, setLang, onEdit, onChangePlan, onCancelSub, onSignOut, onReferral, onAlumni, onSurveyDash, onOpenImpact }) {
  const t = useT();
  const tier = tierById(profile.tierId);
  const isPaid = tier.id !== "gratis";
  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={t("Profil")} right={<Settings size={18} color="var(--sage)" />} />

      {/* Identity */}
      <section className="px-5 pt-5 flex items-center gap-3">
        <div style={{
          width: 64, height: 64, borderRadius: 999,
          background: "linear-gradient(135deg, var(--gold) 0%, var(--clay) 100%)",
          color: "var(--cream)",
          display: "grid", placeItems: "center",
          fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600,
          boxShadow: "var(--shadow-soft)",
        }}>
          {(profile.name || "?").trim().charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display" style={{ fontSize: 22, color: "var(--forest)", letterSpacing:"-.01em" }}>
            {profile.name}
          </div>
          <div className="text-sm" style={{ color: "var(--leaf)" }}>{profile.city}</div>
          <div className="text-[11px] mt-0.5" style={{ color: "var(--sage)" }}>
            {t("Bergabung")} {profile.joined}
          </div>
        </div>
        <button onClick={onEdit} className="pill pill-leaf" style={{ fontSize: 11 }}>
          <Pencil size={12} /> {t("Edit profil")}
        </button>
      </section>

      {/* Subscription summary */}
      <section className="px-5 mt-5">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Langgananmu")}
        </div>
        <div className="card p-4 relative overflow-hidden" style={{
          background: isPaid
            ? "linear-gradient(180deg, var(--forest) 0%, #0F2E20 100%)"
            : "linear-gradient(180deg, var(--cream) 0%, rgba(231,223,206,.5) 100%)",
          borderColor: isPaid ? "transparent" : "var(--mist)",
        }}>
          {isPaid && (
            <div className="blob" style={{
              width: 200, height: 160, top: -40, right: -40,
              background: "radial-gradient(circle, rgba(216,163,58,.35), transparent 70%)",
            }} />
          )}
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5">
                {isPaid && <Crown size={14} color="var(--gold)" />}
                <div className="text-[10px] uppercase tracking-wider" style={{
                  color: isPaid ? "var(--gold-soft)" : "var(--clay)", fontWeight: 700,
                }}>
                  {lang === "en" ? tier.en : tier.name} · {lang === "en" ? tier.enTag : tier.tag}
                </div>
              </div>
              <div className="font-display mt-1" style={{
                fontSize: 22, lineHeight: 1.1, letterSpacing:"-.01em",
                color: isPaid ? "var(--cream)" : "var(--forest)",
              }}>
                {lang === "en" ? tier.enPriceLabel : tier.priceLabel}
              </div>
              {isPaid && profile.renewsOn && (
                <div className="text-xs mt-1" style={{ color: "var(--gold-soft)" }}>
                  {t("Aktif sampai")} {profile.renewsOn}
                </div>
              )}
            </div>
          </div>
          <div className="relative mt-3 flex flex-col gap-1.5">
            {tier.perks.slice(0, 3).map((p, i) => (
              <div key={i} className="flex items-start gap-2 text-sm" style={{ color: isPaid ? "var(--cream)" : "var(--ink)" }}>
                <Check size={13} color={isPaid ? "var(--gold)" : "var(--leaf)"} style={{ marginTop: 4, flexShrink: 0 }} strokeWidth={3} />
                {trL(p, lang)}
              </div>
            ))}
          </div>
          <div className="relative mt-4 flex gap-2">
            <button onClick={onChangePlan} className="btn btn-gold" style={{
              padding: "10px 14px", fontSize: 13, borderRadius: 12, flex: 1,
            }}>
              {isPaid ? t("Ubah paket") : t("Ubah paket")} <ArrowRight size={14} />
            </button>
            {isPaid && (
              <button onClick={onCancelSub} className="text-xs" style={{
                color: "var(--gold-soft)", fontWeight: 600, padding: "0 8px",
              }}>
                {t("Batalkan langganan")}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Account details */}
      <section className="px-5 mt-5">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Detail akunmu")}
        </div>
        <div className="card divide-y" style={{ padding: 0 }}>
          {[
            { label: "Nama", value: profile.name },
            { label: "Email", value: profile.email },
            { label: "Telepon", value: profile.phone },
            { label: "Kota", value: profile.city },
            { label: "Tahap hidup", value: profile.stage },
            { label: "Bidang minat", value: profile.fields.join(" · ") },
          ].map((row, i, arr) => (
            <div key={row.label} className="flex items-center justify-between px-4 py-3" style={{
              borderBottom: i < arr.length - 1 ? "1px solid var(--mist)" : "none",
            }}>
              <div className="text-xs" style={{ color: "var(--sage)", fontWeight: 600 }}>{t(row.label)}</div>
              <div className="text-sm text-right max-w-[60%] truncate" style={{ color: "var(--ink)" }}>{row.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Settings: language */}
      <section className="px-5 mt-5">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Komunitas & hadiah")}
        </div>
        <div className="flex flex-col gap-2.5">
          <button onClick={onReferral} className="card w-full p-4 flex items-center gap-3">
            <div style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(123,45,63,.08)", color: "var(--srijau-wine)", display: "grid", placeItems: "center" }}>
              <Gift size={18} />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700 }}>{t("Ajak 3, dapat 1 bulan gratis")}</div>
              <div className="text-xs" style={{ color: "var(--sage)" }}>{t("Program referral")}</div>
            </div>
            <ChevronRight size={18} color="var(--sage)" />
          </button>
          <button onClick={onAlumni} className="card w-full p-4 flex items-center gap-3" style={{ opacity: isPaid && tier.id === "profesional" ? 1 : 0.6 }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(46,105,81,.1)", color: "var(--srijau-forest)", display: "grid", placeItems: "center" }}>
              <Users size={18} />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700 }}>{t("Alumni Circle")}</div>
              <div className="text-xs" style={{ color: "var(--sage)" }}>{t("Komunitas tertutup · Profesional")}</div>
            </div>
            {tier.id === "profesional" ? <ChevronRight size={18} color="var(--sage)" /> : <Lock size={15} color="var(--sage)" />}
          </button>
        </div>
      </section>

      {/* Settings: language */}
      <section className="px-5 mt-5">
        <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
          {t("Pengaturan")}
        </div>
        <div className="card p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Globe size={18} color="var(--leaf)" />
            <div>
              <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>{t("Bahasa")}</div>
              <div className="text-xs" style={{ color: "var(--sage)" }}>
                {lang === "id" ? t("Indonesia") : t("Inggris")}
              </div>
            </div>
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            padding: 3, background: "var(--paper)", borderRadius: 999, border: "1px solid var(--mist)",
          }}>
            {[
              { k: "id", label: "ID" },
              { k: "en", label: "EN" },
            ].map((opt) => (
              <button key={opt.k} onClick={() => setLang(opt.k)} style={{
                padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700,
                background: lang === opt.k ? "var(--forest)" : "transparent",
                color: lang === opt.k ? "var(--cream)" : "var(--sage)",
                transition: "all .2s ease",
              }}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sign out */}
      <section className="px-5 mt-5">
        <button
          onClick={onSignOut}
          className="card w-full p-4 flex items-center justify-between"
          style={{ borderStyle: "dashed", background: "transparent", color: "var(--clay)" }}
        >
          <div className="flex items-center gap-2">
            <LogOut size={16} /> <span className="text-sm font-semibold">{t("Keluar")}</span>
          </div>
          <ChevronRight size={16} />
        </button>
        {/* Internal link — survey results dashboard (N16) */}
        <button onClick={onSurveyDash} className="w-full text-center mt-4 text-[11px]" style={{ color: "var(--sage)", fontWeight: 600 }}>
          {t("Dashboard hasil survei")} →
        </button>
        {/* Internal link — partner funnel & outcomes (moved off the home screen) */}
        <button onClick={onOpenImpact} className="w-full text-center mt-2 text-[11px]" style={{ color: "var(--sage)", fontWeight: 600 }}>
          {t("Untuk mitra & dampak")} · {t("Lihat funnel & outcome kami")} →
        </button>
      </section>
    </div>
  );
}

// ============================ EDIT PROFILE ===========================
function EditProfileSheet({ profile, onClose, onSave }) {
  const t = useT();
  const [draft, setDraft] = useState(profile);
  function field(label, key, type = "text") {
    return (
      <label className="flex flex-col gap-1" key={key}>
        <span className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>
          {t(label)}
        </span>
        <input
          type={type}
          value={draft[key] || ""}
          onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
          style={{
            padding: "12px 14px", borderRadius: 14, fontSize: 15,
            background: "var(--paper)", border: "1.5px solid var(--mist)",
            color: "var(--ink)", outline: "none", fontFamily: "var(--font-body)",
          }}
        />
      </label>
    );
  }
  return (
    <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(22,36,30,.45)" }}>
      <div className="anim-fade-up w-full" style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
        maxHeight: "92%", overflowY: "auto",
      }}>
        <div className="flex justify-center pt-3 pb-1">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="px-5 pt-3 pb-2 flex items-center justify-between">
          <h2 className="font-display" style={{ fontSize: 22, color: "var(--forest)", letterSpacing:"-.01em" }}>
            {t("Edit profil")}
          </h2>
          <button onClick={onClose} style={{ color: "var(--sage)" }} className="p-1"><X size={18} /></button>
        </div>
        <div className="px-5 mt-3 flex flex-col gap-3 pb-3">
          {field("Nama", "name")}
          {field("Email", "email", "email")}
          {field("Telepon", "phone", "tel")}
          {field("Kota", "city")}
          {field("Tahap hidup", "stage")}
        </div>
        <div className="px-5 mt-2 pb-7 flex flex-col gap-2.5">
          <GoldButton onClick={() => onSave(draft)} full>{t("Simpan perubahan")}</GoldButton>
          <button onClick={onClose} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>
            {t("Tutup")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================ SUBSCRIPTION ===========================
function SubscriptionSheet({ currentTierId, lang, onClose, onChoose }) {
  const t = useT();
  const [selected, setSelected] = useState(currentTierId);
  const [annual, setAnnual] = useState(false);
  const sel = tierById(selected);
  return (
    <div className="absolute inset-0 z-50" style={{ background: "var(--cream)" }}>
      <Header title={t("Pilih paket Srijau")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 32 }}>
        <section className="px-5 pt-4">
          <p className="text-sm" style={{ color: "var(--ink)" }}>
            {t("Yang berbayar bukan informasi — melainkan percepatan, manusia, dan jaminan outcome.")}
          </p>
        </section>

        {/* Monthly / Annual billing toggle */}
        <section className="px-5 mt-4">
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            padding: 4, background: "var(--paper)", borderRadius: 999, border: "1px solid var(--mist)",
          }}>
            {[
              { k: false, label: t("Bulanan") },
              { k: true,  label: t("Tahunan · hemat") },
            ].map((o) => (
              <button key={String(o.k)} onClick={() => setAnnual(o.k)} style={{
                padding: "9px 8px", borderRadius: 999, fontSize: 12.5, fontWeight: 700,
                background: annual === o.k ? "var(--srijau-wine)" : "transparent",
                color: annual === o.k ? "var(--ivory)" : "var(--sage)",
                transition: "all .2s ease",
              }}>
                {o.label}
              </button>
            ))}
          </div>
        </section>

        <section className="px-5 mt-4 flex flex-col gap-3">
          {TIERS.map((tier) => {
            const isCurrent = tier.id === currentTierId;
            const isSelected = tier.id === selected;
            const isFree = tier.id === "gratis";
            const monthly = annual ? tier.annualPerMonth : tier.pricePerMonth;
            const priceTxt = isFree ? (lang === "en" ? "Rp 0" : "Rp 0")
              : `Rp ${monthly.toLocaleString("id-ID")}`;
            return (
              <button
                key={tier.id}
                onClick={() => setSelected(tier.id)}
                className="card text-left p-4 relative anim-fade-up"
                style={{
                  borderColor: isSelected ? "var(--srijau-wine)" : (tier.popular ? "rgba(200,155,92,.5)" : "var(--mist)"),
                  borderWidth: isSelected ? 2 : 1,
                  background: tier.popular ? "linear-gradient(180deg, rgba(232,200,150,.22) 0%, var(--ivory) 80%)" : "var(--ivory)",
                  boxShadow: isSelected ? "0 14px 32px rgba(123,45,63,.18)" : "var(--shadow-card)",
                }}
              >
                {tier.popular && (
                  <div className="absolute" style={{
                    top: -10, right: 16,
                    padding: "4px 10px", borderRadius: 999,
                    background: "var(--gold)", color: "#3a2a10",
                    fontSize: 10, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase",
                    boxShadow: "var(--shadow-gold)",
                  }}>
                    {t("Direkomendasikan")}
                  </div>
                )}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="font-display" style={{ fontSize: 20, color: "var(--forest)", lineHeight: 1.1 }}>
                        {lang === "en" ? tier.en : tier.name}
                      </div>
                      <span className="pill" style={{ fontSize: 10, padding: "3px 8px" }}>
                        {lang === "en" ? tier.enTagline : tier.tagline}
                      </span>
                    </div>
                    <div className="font-display mt-1 flex items-baseline gap-1" style={{
                      fontSize: 24, color: isFree ? "var(--srijau-forest)" : "var(--srijau-wine)", letterSpacing:"-.01em",
                    }}>
                      {priceTxt}
                      {!isFree && <span style={{ fontSize: 12, color: "var(--sage)", fontWeight: 600 }}>/{t("bln")}</span>}
                    </div>
                    {!isFree && annual && (
                      <span className="pill pill-gold" style={{ marginTop: 6, fontSize: 10 }}>
                        {t("Ditagih tahunan")}
                      </span>
                    )}
                  </div>
                  <div style={{
                    width: 24, height: 24, borderRadius: 999, flexShrink: 0,
                    border: `2px solid ${isSelected ? "var(--srijau-wine)" : "var(--mist-light)"}`,
                    background: isSelected ? "var(--srijau-wine)" : "transparent",
                    display: "grid", placeItems: "center",
                  }}>
                    {isSelected && <Check size={14} color="var(--ivory)" strokeWidth={3} />}
                  </div>
                </div>
                <div className="mt-3 flex flex-col gap-1.5">
                  {tier.perks.map((p, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink)" }}>
                      <Check size={13} color="var(--leaf)" style={{ marginTop: 4, flexShrink: 0 }} strokeWidth={3} />
                      {trL(p, lang)}
                    </div>
                  ))}
                </div>
                {isCurrent && (
                  <div className="mt-3 text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
                    ● {t("Paket saat ini")}
                  </div>
                )}
              </button>
            );
          })}
        </section>

        <section className="px-5 mt-5 flex flex-col gap-2.5">
          {selected !== currentTierId ? (
            <GoldButton onClick={() => onChoose(selected, annual)} full>
              {sel.id === "gratis" ? t("Turun ke Gratis") : t("Pilih paket ini")}
            </GoldButton>
          ) : (
            <button disabled className="btn" style={{
              background: "var(--mist)", color: "var(--sage)", cursor: "not-allowed",
            }}>
              {t("Paket saat ini")}
            </button>
          )}
          <div className="text-center text-[11px]" style={{ color: "var(--sage)" }}>
            {t("Kamu tetap punya akses penuh ke diagnostik dan Jalur Karierku.")}
          </div>
          <button onClick={onClose} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>
            {t("Tutup")}
          </button>
        </section>
      </div>
    </div>
  );
}

// ============================ CANCEL SUB ===========================
function CancelSubSheet({ onClose, onConfirm }) {
  const t = useT();
  return (
    <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(22,36,30,.45)" }}>
      <div className="anim-fade-up w-full p-5 pb-7" style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
      }}>
        <div className="flex justify-center mb-3">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="text-center">
          <Heart size={28} color="var(--clay)" style={{ margin: "0 auto" }} />
          <h2 className="font-display mt-2" style={{ fontSize: 22, color: "var(--forest)" }}>
            {t("Yakin ingin membatalkan?")}
          </h2>
          <p className="text-sm mt-2" style={{ color: "var(--ink)", textWrap: "pretty" }}>
            {t("Kamu akan kembali ke paket Bibit (gratis) di akhir periode tagihan.")}
          </p>
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          <LeafButton onClick={onClose} full>{t("Tidak, tetap berlangganan")}</LeafButton>
          <button onClick={onConfirm} className="text-sm" style={{ color: "var(--clay)", fontWeight: 700, padding: 8 }}>
            {t("Ya, batalkan")}
          </button>
        </div>
      </div>
    </div>
  );
}
