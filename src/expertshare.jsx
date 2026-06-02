// expertshare.jsx — v10 Content Efficacy Lab: science-grounded reads with a
// non-blocking pre-test → article → post-test → personal-insight reward loop,
// plus the internal /admin/content-efficacy dashboard.

function _esBidangName(slug) {
  if (slug === "cross") return "Lintas bidang";
  const b = (window.BIDANG || []).find(x => x.slug === slug);
  return b ? b.name : slug;
}
// Stable pseudo-random 65–85 per article id (for the crowd-insight %).
function _crowdPct(id) {
  let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return 65 + (h % 21);
}

// ----- Expert Share card (visually distinct: clay left border + chip + 📚) ---
function ExpertShareCard({ article, onOpen, width }) {
  const { Clock } = LucideReact;
  return (
    <button onClick={() => onOpen(article)} className="card text-left p-4 anim-fade-up flex flex-col h-full"
      style={{ borderLeft: "3px solid var(--clay)", background: "var(--cream)", ...(width ? { width } : {}) }}>
      <span style={{
        alignSelf: "flex-start", fontSize: 10, fontWeight: 700, letterSpacing: ".08em",
        padding: "3px 9px", borderRadius: 999, background: "var(--clay)", color: "var(--ivory)", textTransform: "uppercase",
      }}>Research Share</span>
      <div className="font-display mt-2.5 flex items-start gap-1.5" style={{ fontSize: 17, fontWeight: 500, color: "var(--forest)", lineHeight: 1.22 }}>
        <span style={{ flexShrink: 0 }}>📚</span><span>{article.title}</span>
      </div>
      <div className="mt-2 flex items-center gap-3 text-[11.5px] flex-1 items-end" style={{ color: "var(--sage)" }}>
        <span className="flex items-center gap-1"><Clock size={12} /> {article.minutes} menit</span>
        <span>📚 {(article.mainSource || "").split("—")[0].split("&")[0].trim()}</span>
      </div>
    </button>
  );
}

// ----- Section helper: Expert Share for a given bidang slug -----------------
function ExpertShareBidangSection({ slug, onOpen }) {
  const arts = (window.ES_CONTENT || []).filter(a => a.bidang === slug);
  const bn = _esBidangName(slug);
  if (arts.length === 0) return null;
  return (
    <section className="pt-8">
      <div className="px-5">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700, letterSpacing: ".1em" }}>Research Share — {bn}</div>
        <h3 className="font-display mt-1" style={{ fontSize: 20, color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.2 }}>Konten ilmiah, enak dibaca.</h3>
        <p className="mt-1.5 text-sm" style={{ color: "var(--sage)", lineHeight: 1.45 }}>Dari data terakreditasi, disederhanakan untuk semua.</p>
      </div>
      <div className="px-5 mt-3 flex flex-col gap-2.5">
        {arts.map(a => <ExpertShareCard key={a.id} article={a} onOpen={onOpen} />)}
      </div>
    </section>
  );
}

// ----- Beranda section: "Reset Trend" (Research Share collection) -----------
function ExpertShareHub({ onOpen, onSeeAll }) {
  const { FlaskConical, ArrowRight } = LucideReact;
  const arts = (window.ES_CONTENT || []).filter(a => a.bidang !== "cross").slice(0, 4);
  return (
    <section className="pt-9">
      <div className="px-5 mb-1 flex items-center gap-2">
        <FlaskConical size={16} color="var(--clay)" />
        <h2 className="font-display" style={{ fontSize: 20, fontWeight: 500, color: "var(--ink)", letterSpacing: "-.01em" }}>Reset Trend</h2>
      </div>
      <p className="px-5 text-[13px] mb-3" style={{ color: "var(--sage)", lineHeight: 1.4 }}>Konten ilmiah tentang dunia hijau Indonesia. Riset terverifikasi, dibaca dalam hitungan menit.</p>
      <div className="snap-x px-5">
        {arts.map(a => <div key={a.id} style={{ width: 256 }}><ExpertShareCard article={a} onOpen={onOpen} /></div>)}
      </div>
      {onSeeAll && (
        <div className="px-5 mt-4">
          <button onClick={onSeeAll} className="btn btn-leaf" style={{ fontSize: 13.5, padding: "10px 16px" }}>Lihat semua Reset Trend <ArrowRight size={15} strokeWidth={2.2} /></button>
        </div>
      )}
    </section>
  );
}

// ============================================================
//  Pre/post test sub-widgets
// ============================================================
function FamiliarityScale({ value, onPick }) {
  const labels = ["Asing", "Sedikit", "Lumayan tau", "Cukup paham", "Sangat paham"];
  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map((n, i) => {
        const on = value === n;
        return (
          <button key={n} onClick={() => onPick(n)} className="flex-1 flex flex-col items-center justify-center"
            style={{
              minHeight: 56, padding: "8px 2px", borderRadius: 12,
              background: on ? "var(--forest)" : "var(--cream)", color: on ? "var(--cream)" : "var(--ink)",
              border: `1.5px solid ${on ? "var(--forest)" : "var(--mist)"}`, transition: "all .15s ease",
            }}>
            <span className="font-display" style={{ fontSize: 18, lineHeight: 1 }}>{n}</span>
            <span style={{ fontSize: 9.5, marginTop: 3, lineHeight: 1.1, textAlign: "center" }}>{labels[i]}</span>
          </button>
        );
      })}
    </div>
  );
}
function ChoiceList({ options, value, onPick }) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button key={o} onClick={() => onPick(o)} className="text-left"
            style={{
              padding: "13px 16px", borderRadius: 14, fontSize: 14.5, fontWeight: 500,
              background: on ? "var(--forest)" : "var(--cream)", color: on ? "var(--cream)" : "var(--ink)",
              border: `1.5px solid ${on ? "var(--forest)" : "var(--mist)"}`, transition: "all .15s ease",
            }}>{o}</button>
        );
      })}
    </div>
  );
}

const INTEREST_PRE = ["Ya, sangat tertarik", "Mungkin, tergantung peluang", "Belum, tapi mau tau lebih dulu"];
const INTEREST_POST = ["Lebih tertarik dari sebelumnya", "Sama seperti sebelumnya", "Kurang tertarik dari sebelumnya"];

// ============================================================
//  Expert Share reader (the full efficacy loop)
// ============================================================
function ExpertShareScreen({ article, onClose, onHome, onCTA, onOpenExpert }) {
  const { ArrowRight, X, FlaskConical, TrendingUp } = LucideReact;
  const scrollRef = useRef(null);
  // phases: banner → (pre1 → pre2 →) reading ; postPrompt → post1 → post2 → post3 → reward
  const [stage, setStage] = useState("banner"); // banner | pre1 | pre2 | reading
  const [skippedPre, setSkippedPre] = useState(false);
  const [preFam, setPreFam] = useState(null);
  const [preInterest, setPreInterest] = useState(null);
  const [reached80, setReached80] = useState(false);
  const [postStage, setPostStage] = useState(null); // null | prompt | p1 | p2 | p3 | reward
  const [postFam, setPostFam] = useState(null);
  const [postInterest, setPostInterest] = useState(null);
  const [openText, setOpenText] = useState("");

  if (!article) return null;
  const reading = stage === "reading";

  function submitPre(fam, interest) {
    if (window.kirimEfficacy) window.kirimEfficacy({ article_id: article.id, test_type: "pre", q1_familiarity: fam, q2_interest: interest, skipped_pre: false });
    setStage("reading");
  }
  function onScroll() {
    const el = scrollRef.current; if (!el) return;
    const denom = el.scrollHeight - el.clientHeight;
    if (denom > 0 && el.scrollTop / denom >= 0.8) setReached80(true);
  }
  useEffect(() => {
    if (reached80 && postStage === null) setPostStage("prompt");
  }, [reached80, postStage]);

  function submitPost() {
    if (window.kirimEfficacy) window.kirimEfficacy({
      article_id: article.id, test_type: "post",
      q1_familiarity: postFam, q2_interest: postInterest, q3_open_text: openText || "", skipped_pre: skippedPre,
    });
    setPostStage("reward");
  }

  // ---------- Pre-test banner / inline ----------
  const preBanner = (
    <div className="mx-4 mt-4 p-4 anim-fade-up" style={{ background: "var(--cream)", border: "0.5px solid var(--srijau-wine-soft)", borderRadius: 22 }}>
      {stage === "banner" && (
        <>
          <div className="font-display flex items-center gap-2" style={{ fontSize: 16, fontWeight: 500, color: "var(--forest)" }}>🔬 Ikut riset 15 detik?</div>
          <p className="mt-1.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.5 }}>Sebelum baca artikel, jawab 2 pertanyaan singkat. Kamu bantu kami pelajari efektivitas konten — bagian dari riset kami.</p>
          <div className="mt-3 flex gap-2.5">
            <button onClick={() => setStage("pre1")} className="btn btn-leaf" style={{ height: 36, padding: "0 16px", fontSize: 13.5 }}>Ikut riset</button>
            <button onClick={() => { setSkippedPre(true); setStage("reading"); }} className="btn btn-ghost" style={{ height: 36, padding: "0 16px", fontSize: 13.5 }}>Skip, langsung baca</button>
          </div>
        </>
      )}
      {stage === "pre1" && (
        <>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>Pre-test · 1 dari 2</div>
          <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>Seberapa familiar kamu dengan {article.topic}?</div>
          <div className="mt-3"><FamiliarityScale value={preFam} onPick={(n) => { setPreFam(n); setTimeout(() => setStage("pre2"), 180); }} /></div>
        </>
      )}
      {stage === "pre2" && (
        <>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>Pre-test · 2 dari 2</div>
          <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>Apakah kamu tertarik bekerja di bidang {article.topic}?</div>
          <div className="mt-3"><ChoiceList options={INTEREST_PRE} value={preInterest} onPick={(o) => { setPreInterest(o); setTimeout(() => submitPre(preFam, o), 180); }} /></div>
        </>
      )}
    </div>
  );

  // ---------- Reward ----------
  function RewardCard() {
    const crowd = _crowdPct(article.id);
    const hasDelta = !skippedPre && preFam != null && postFam != null;
    const delta = hasDelta ? postFam - preFam : null;
    const interestUp = postInterest === INTEREST_POST[0];
    return (
      <div className="mx-4 mt-4 p-6 anim-fade-up" style={{ background: "var(--cream)", border: "0.5px solid var(--leaf)", borderRadius: 22 }}>
        <div className="font-display" style={{ fontSize: 18, fontWeight: 500, color: "var(--forest)" }}>🌱 Terima kasih atas waktumu</div>
        <p className="mt-2 text-sm" style={{ color: "var(--ink)", lineHeight: 1.6 }}>Berdasarkan jawabanmu:</p>
        {hasDelta && delta > 0 && (
          <div className="mt-3">
            <div className="text-sm" style={{ color: "var(--ink)" }}>📈 Familiaritas kamu naik:</div>
            <div className="font-display" style={{ fontSize: 24, fontWeight: 500, color: "var(--forest)" }}>{preFam} → {postFam} <span className="text-sm" style={{ color: "var(--leaf)" }}>(peningkatan signifikan!)</span></div>
          </div>
        )}
        {hasDelta && delta <= 0 && (
          <p className="mt-3 text-sm" style={{ color: "var(--ink)", lineHeight: 1.6 }}>Familiaritas kamu tetap di level {postFam} — mungkin kamu sudah cukup paham bidang ini. Kalau ada yang kurang jelas, kasih tau kami!</p>
        )}
        {!hasDelta && (
          <div className="mt-3"><div className="text-sm" style={{ color: "var(--ink)" }}>📈 Familiaritasmu sekarang:</div><div className="font-display" style={{ fontSize: 24, fontWeight: 500, color: "var(--forest)" }}>{postFam} / 5</div></div>
        )}
        <div className="mt-3 text-sm" style={{ color: "var(--ink)", lineHeight: 1.6 }}>💚 Interest kamu sekarang: <strong>{interestUp ? "lebih tertarik" : (postInterest === INTEREST_POST[2] ? "kurang tertarik" : "tetap sama")}</strong></div>
        <div className="mt-2 text-sm" style={{ color: "var(--ink)", lineHeight: 1.6 }}>👥 Kamu bagian dari {crowd}% pembaca artikel ini yang merasa lebih tertarik setelah baca.</div>
        <button onClick={onClose} className="btn btn-leaf mt-5" style={{ fontSize: 13.5 }}>Lihat Research Share lainnya <ArrowRight size={15} strokeWidth={2.2} /></button>
      </div>
    );
  }

  // ---------- Post-test inline ----------
  function PostBlock() {
    if (postStage === "reward") return <RewardCard />;
    if (postStage === "prompt") {
      return (
        <div className="mx-4 mt-6 p-4 anim-fade-up" style={{ background: "var(--mist)", border: "0.5px solid var(--mist-light)", borderRadius: 22 }}>
          <div className="font-display" style={{ fontSize: 16, fontWeight: 500, color: "var(--forest)" }}>🔬 Bantu kami mengukur konten ini</div>
          <p className="mt-1.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.5 }}>Kamu udah baca artikel ini. 15 detik untuk {skippedPre ? "1 pertanyaan" : "2 pertanyaan"} singkat — kamu dapat insight personal.</p>
          <button onClick={() => setPostStage("p1")} className="btn btn-leaf mt-3" style={{ height: 38, fontSize: 13.5 }}>Mulai post-test</button>
        </div>
      );
    }
    if (postStage === "p1") {
      return (
        <div className="mx-4 mt-6 p-4 anim-fade-up" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 22 }}>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>Post-test</div>
          <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>Sekarang setelah baca, seberapa familiar kamu dengan {article.topic}?</div>
          <div className="mt-3"><FamiliarityScale value={postFam} onPick={(n) => { setPostFam(n); setTimeout(() => setPostStage("p2"), 180); }} /></div>
        </div>
      );
    }
    if (postStage === "p2") {
      return (
        <div className="mx-4 mt-6 p-4 anim-fade-up" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 22 }}>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>Post-test</div>
          <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>Bagaimana perasaanmu tentang bekerja di bidang ini setelah baca?</div>
          <div className="mt-3"><ChoiceList options={INTEREST_POST} value={postInterest} onPick={(o) => { setPostInterest(o); setTimeout(() => setPostStage("p3"), 180); }} /></div>
        </div>
      );
    }
    if (postStage === "p3") {
      return (
        <div className="mx-4 mt-6 p-4 anim-fade-up" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 22 }}>
          <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>Post-test · opsional</div>
          <div className="font-display mt-1.5" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>Apa 1 hal paling penting yang kamu pelajari? <span style={{ color: "var(--sage)", fontWeight: 400 }}>(opsional)</span></div>
          <textarea value={openText} onChange={(e) => setOpenText(e.target.value.slice(0, 200))} placeholder="Misalnya: aku baru tau bahwa…"
            className="mt-3 w-full" style={{ minHeight: 72, padding: "10px 12px", borderRadius: 12, border: "1px solid var(--mist)", background: "var(--ivory)", fontSize: 14, color: "var(--ink)", resize: "none", outline: "none" }} />
          <div className="mt-1 text-[11px]" style={{ color: "var(--sage)" }}>Boleh skip kalau buru-buru · {openText.length}/200</div>
          <div className="mt-3 flex gap-2.5">
            <GoldButton onClick={submitPost}>Selesai</GoldButton>
            <button onClick={submitPost} className="btn btn-ghost" style={{ fontSize: 13.5 }}>Skip</button>
          </div>
        </div>
      );
    }
    return null;
  }

  const ctaLabel = article.ctaType === "peluang" ? `Lihat peluang di ${_esBidangName(article.bidang)}`
    : article.ctaType === "diagnostic" ? "Cek apakah ini cocok untuk kamu"
    : `Pelajari ${_esBidangName(article.bidang)} lebih dalam`;

  return (
    <div ref={scrollRef} onScroll={onScroll} className="scroll-area pb-28" style={{ height: "100%", background: "var(--cream)" }}>
      <Header title="Research Share" onBack={onClose} onHome={onHome} />

      {/* Pre-test banner (non-blocking) — shows until reading */}
      {!reading && preBanner}

      {reading && (
        <article className="px-5 pt-4">
          {/* (1) header */}
          <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", padding: "4px 10px", borderRadius: 999, background: "var(--clay)", color: "var(--ivory)", textTransform: "uppercase" }}>
            Research Share — {_esBidangName(article.bidang)}
          </span>
          <h1 className="font-display mt-3" style={{ fontSize: 26, color: "var(--forest)", lineHeight: 1.18, letterSpacing: "-.01em", textWrap: "balance" }}>{article.title}</h1>
          <div className="mt-2.5 text-[12px]" style={{ color: "var(--sage)", lineHeight: 1.5 }}>
            ⏱ {article.minutes} menit baca · ✍️ Tim Riset Srijau · 📅 Mei 2026 · 📚 {article.mainSource}
          </div>

          {/* (2) TLDR */}
          <div className="mt-5 p-5" style={{ background: "var(--paper)", borderLeft: "3px solid var(--clay)", borderRadius: 22 }}>
            <div className="font-display" style={{ fontSize: 15, color: "var(--forest)" }}>🔍 Ringkasan singkat</div>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {article.tldr.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-[13.5px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>
                  <span style={{ color: "var(--clay)", marginTop: 1 }}>•</span>{t}
                </li>
              ))}
            </ul>
          </div>

          {/* (3) Faktanya */}
          <h2 className="font-display mt-7" style={{ fontSize: 19, color: "var(--forest)" }}>Faktanya</h2>
          <p className="mt-2 text-[15px]" style={{ color: "var(--ink)", lineHeight: 1.65 }}>{article.faktanya}</p>

          {/* (4) Apa artinya buat kamu */}
          <h2 className="font-display mt-6" style={{ fontSize: 19, color: "var(--forest)" }}>Apa artinya buat kamu?</h2>
          <p className="mt-2 text-[15px]" style={{ color: "var(--ink)", lineHeight: 1.65 }}>{article.artinya}</p>

          {/* (5) Yang sering disalahpahami */}
          <h2 className="font-display mt-6" style={{ fontSize: 19, color: "var(--forest)" }}>Yang sering disalahpahami</h2>
          <div className="mt-3 flex flex-col gap-3">
            {article.misconceptions.map((m, i) => (
              <div key={i} className="card p-3.5">
                <div className="text-[13.5px]" style={{ color: "var(--srijau-wine)", lineHeight: 1.45 }}>❌ {m.wrong}</div>
                <div className="text-[13.5px] mt-1.5" style={{ color: "var(--srijau-forest)", lineHeight: 1.45 }}>✅ {m.right}</div>
              </div>
            ))}
          </div>

          {/* (6) Sumber & metodologi */}
          <div className="mt-6 p-4" style={{ background: "var(--mist)", borderRadius: 14 }}>
            <div className="text-[13px]" style={{ color: "var(--forest)", fontWeight: 700 }}>📚 Sumber referensi:</div>
            <ol className="mt-2 flex flex-col gap-1.5">
              {article.sources.map((s, i) => (
                <li key={i} className="text-[12.5px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{i + 1}. <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "var(--srijau-wine)", textDecoration: "underline" }}>{s}</a></li>
              ))}
            </ol>
          </div>

          {/* (7) CTA */}
          <div className="mt-7">
            <GoldButton full onClick={() => onCTA(article)}>{ctaLabel} <ArrowRight size={17} strokeWidth={2.4} /></GoldButton>
          </div>

          {/* Post-test inline (appears after 80% scroll) */}
          <PostBlock />
        </article>
      )}
    </div>
  );
}

// ============================================================
//  Internal dashboard — /admin/content-efficacy
// ============================================================
function ContentEfficacyDashboard({ onClose }) {
  const { ArrowLeft, Download } = LucideReact;
  const ROWS = window.EFFICACY_ROWS || [];
  const SUM = window.EFFICACY_SUMMARY || {};
  const ART = window.ES_CONTENT || [];
  const [bidang, setBidang] = useState("Semua");
  const [period, setPeriod] = useState("Semua");
  const [sortKey, setSortKey] = useState("interestUp");
  const [openRow, setOpenRow] = useState(null);

  const statusMeta = { green: { dot: "#2E6951", t: "🟢 Efektif" }, yellow: { dot: "#C89B5C", t: "🟡 Cek lagi" }, red: { dot: "#7B2D3F", t: "🔴 Ulas" } };
  const bidangOpts = ["Semua", ...(window.BIDANG || []).map(b => b.name), "Lintas bidang"];
  let rows = ROWS.filter(r => bidang === "Semua" || _esBidangName(r.bidang) === bidang);
  rows = [...rows].sort((a, b) => b[sortKey] - a[sortKey]);

  const metrics = [
    { v: SUM.totalResponses, l: "Total responses" },
    { v: "+" + SUM.avgDelta, l: "Avg awareness Δ" },
    { v: SUM.interestUpPct + "%", l: "% interest naik" },
    { v: SUM.articlesTested, l: "Articles tested" },
  ];
  const Th = ({ k, children, num }) => (
    <th onClick={() => k && setSortKey(k)} style={{ textAlign: num ? "right" : "left", padding: "8px 10px", fontSize: 11, color: "var(--sage)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", cursor: k ? "pointer" : "default", whiteSpace: "nowrap" }}>{children}</th>
  );

  const detailArticle = openRow ? ART.find(a => a.id === openRow.id) : null;
  const openTexts = [
    "Aku baru tau bidang ini nggak harus background teknik.",
    "Ternyata banyak peran non-teknis yang dibutuhkan.",
    "Gaji-nya ternyata kompetitif, ini mengubah pandanganku.",
    "Aku jadi pengen cek diagnostik 90 detik.",
    "Penjelasannya enak dibaca, nggak bikin pusing.",
  ];

  return (
    <div className="scroll-area" style={{ position: "fixed", inset: 0, zIndex: 220, background: "var(--cream)", overflowY: "auto" }}>
      <header className="sticky top-0 z-10" style={{ background: "rgba(250,246,240,.92)", backdropFilter: "blur(14px) saturate(150%)", borderBottom: "1px solid var(--mist)" }}>
        <div className="mx-auto px-5 py-3 flex items-center gap-3" style={{ maxWidth: 1180 }}>
          <button onClick={onClose} className="flex items-center gap-1.5 text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}><ArrowLeft size={18} /> Kembali</button>
          <div style={{ width: 1, height: 18, background: "var(--mist-light)" }} />
          <div className="font-display" style={{ fontSize: 15, color: "var(--forest)" }}>Content Efficacy</div>
        </div>
      </header>

      <div className="mx-auto px-5 py-10 md:py-12" style={{ maxWidth: 1080 }}>
        <div className="eyebrow" style={{ color: "var(--sage)", fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>Internal — Content Efficacy</div>
        <h1 className="font-display mt-2" style={{ fontSize: "clamp(26px,4vw,40px)", color: "var(--forest)", letterSpacing: "-.02em", lineHeight: 1.1 }}>Apakah konten kami bekerja?</h1>
        <p className="mt-2" style={{ fontSize: 15, color: "var(--ink)" }}>Data dari pre-test & post-test pembaca Research Share.</p>

        {/* metric strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <div key={i} className="card p-5" style={{ borderRadius: 22, borderWidth: 0.5 }}>
              <div className="font-display" style={{ fontSize: 32, fontWeight: 500, color: "var(--forest)", lineHeight: 1, letterSpacing: "-.01em" }}>{m.v}</div>
              <div className="mt-2 text-[12px]" style={{ color: "var(--sage)" }}>{m.l}</div>
            </div>
          ))}
        </div>

        {/* filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {bidangOpts.map(o => <ConstraintPill key={o} label={o} active={bidang === o} onClick={() => setBidang(o)} />)}
          <span style={{ width: 1, height: 22, background: "var(--mist)", margin: "0 4px" }} />
          {["7 hari", "30 hari", "90 hari", "Semua"].map(o => <ConstraintPill key={o} label={o} active={period === o} onClick={() => setPeriod(o)} />)}
          <button onClick={() => {}} className="btn btn-leaf ml-auto" style={{ fontSize: 12.5, padding: "8px 14px" }}><Download size={14} /> Export CSV</button>
        </div>

        {/* table */}
        <div className="card mt-5 overflow-x-auto" style={{ padding: 0, borderRadius: 18 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
            <thead><tr style={{ borderBottom: "1px solid var(--mist)" }}>
              <Th>Article</Th><Th k="reads" num>Reads</Th><Th k="completedPct" num>Pre+Post</Th><Th k="deltaFam" num>Avg Δ fam.</Th><Th k="interestUp" num>% interest up</Th><Th>Status</Th>
            </tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} onClick={() => setOpenRow(r)} style={{ borderBottom: "1px solid var(--mist)", cursor: "pointer" }}>
                  <td style={{ padding: "11px 10px" }}><div className="text-[13px]" style={{ color: "var(--forest)", fontWeight: 600 }}>{r.id}</div><div className="text-[11.5px]" style={{ color: "var(--sage)" }}>{r.short}</div></td>
                  <td style={{ padding: "11px 10px", textAlign: "right", fontSize: 13, color: "var(--ink)" }}>{r.reads}</td>
                  <td style={{ padding: "11px 10px", textAlign: "right", fontSize: 13, color: "var(--ink)" }}>{r.completed} ({r.completedPct}%)</td>
                  <td style={{ padding: "11px 10px", textAlign: "right", fontSize: 13, color: "var(--forest)", fontWeight: 600 }}>+{r.deltaFam}</td>
                  <td style={{ padding: "11px 10px", textAlign: "right", fontSize: 13, color: "var(--ink)" }}>{r.interestUp}%</td>
                  <td style={{ padding: "11px 10px", fontSize: 12.5, whiteSpace: "nowrap" }}>{statusMeta[r.status].t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px]" style={{ color: "var(--sage)" }}>Tap baris untuk detail per artikel. Data mock untuk prototype.</p>
      </div>

      {/* row detail overlay */}
      {openRow && detailArticle && (
        <div className="fixed inset-0 z-10 flex items-end sm:items-center justify-center" style={{ background: "rgba(26,22,18,.45)" }} onClick={() => setOpenRow(null)}>
          <div className="anim-fade-up" onClick={(e) => e.stopPropagation()} style={{ background: "var(--cream)", borderRadius: 22, width: "100%", maxWidth: 520, maxHeight: "86vh", overflowY: "auto", margin: 16, padding: 22 }}>
            <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>{openRow.id} · {statusMeta[openRow.status].t}</div>
            <div className="font-display mt-1" style={{ fontSize: 18, color: "var(--forest)", lineHeight: 1.2 }}>{detailArticle.title}</div>

            {/* histogram: pre vs post familiarity */}
            <div className="mt-5 text-[12px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>Distribusi familiaritas (pre → post)</div>
            <div className="mt-3 flex items-end gap-3" style={{ height: 120 }}>
              {[1, 2, 3, 4, 5].map((n) => {
                const pre = Math.max(6, (5 - Math.abs(n - 2)) * 14 + (n * 3));
                const post = Math.max(6, (5 - Math.abs(n - 4)) * 16 + (n * 2));
                return (
                  <div key={n} className="flex-1 flex flex-col items-center justify-end gap-1" style={{ height: "100%" }}>
                    <div className="flex items-end gap-1" style={{ height: "100%", width: "100%", justifyContent: "center" }}>
                      <div style={{ width: 12, height: pre + "%", background: "var(--mist-light)", borderRadius: "4px 4px 0 0" }} title="pre" />
                      <div style={{ width: 12, height: post + "%", background: "var(--leaf)", borderRadius: "4px 4px 0 0" }} title="post" />
                    </div>
                    <div style={{ fontSize: 10, color: "var(--sage)" }}>{n}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-1 flex items-center gap-3 text-[11px]" style={{ color: "var(--sage)" }}>
              <span className="flex items-center gap-1"><span style={{ width: 9, height: 9, background: "var(--mist-light)", borderRadius: 2 }} /> Pre</span>
              <span className="flex items-center gap-1"><span style={{ width: 9, height: 9, background: "var(--leaf)", borderRadius: 2 }} /> Post</span>
            </div>

            {/* interest split */}
            <div className="mt-5 text-[12px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>Perubahan interest</div>
            <div className="mt-2 flex h-6 rounded-full overflow-hidden" style={{ border: "1px solid var(--mist)" }}>
              <div style={{ width: openRow.interestUp + "%", background: "var(--leaf)" }} />
              <div style={{ width: Math.round((100 - openRow.interestUp) * 0.7) + "%", background: "var(--mist-light)" }} />
              <div style={{ flex: 1, background: "var(--srijau-wine-soft)" }} />
            </div>
            <div className="mt-1.5 text-[11.5px]" style={{ color: "var(--ink)" }}>{openRow.interestUp}% lebih tertarik · sisanya tetap / kurang</div>

            {/* open texts */}
            <div className="mt-5 text-[12px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>Insight terbuka terakhir</div>
            <div className="mt-2 flex flex-col gap-2">
              {openTexts.map((t, i) => (
                <div key={i} className="text-[13px] p-2.5" style={{ background: "var(--ivory)", borderRadius: 10, border: "1px solid var(--mist)", color: "var(--ink)", lineHeight: 1.4 }}>“{t}”</div>
              ))}
            </div>
            <button onClick={() => setOpenRow(null)} className="btn btn-ghost mt-5 w-full" style={{ fontSize: 13.5 }}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, {
  ExpertShareCard, ExpertShareBidangSection, ExpertShareHub,
  ExpertShareScreen, ContentEfficacyDashboard,
});
