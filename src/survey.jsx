// survey.jsx — Litmus-test survey system for Srijau.
// Touchpoint A (post-Pathway sheet) + B (floating button) share SurveySheet.
// Touchpoint C is ExitIntent (desktop landing). FullSurveyScreen = N15.
// SurveyResultsDashboard = N16. All bilingual via useLang + trL.

// ---------- Touchpoint A & B: quick 2-question bottom sheet ----------
function SurveySheet({ mode = "pathway", onClose, onSubmit, onOpenFull }) {
  const lang = useLang();
  const L = (id, en) => (lang === "en" ? en : id);
  const { X, ArrowRight, MessageCircle } = LucideReact;
  const S = SURVEY_SHEET;

  const [emoji, setEmoji] = useState(null);
  const [openText, setOpenText] = useState("");
  const [dragY, setDragY] = useState(0);
  const dragRef = useRef({ active: false, startY: 0 });

  // Titik A (post-Pathway) → "Kirim & ikut undian"; Titik B (floating) → "Kirim suaramu".
  const ctaLabel = mode === "pathway"
    ? L("Kirim & ikut undian", "Send & enter the raffle")
    : L("Kirim suaramu", "Send your voice");

  function onPointerDown(e) {
    dragRef.current = { active: true, startY: e.clientY };
  }
  function onPointerMove(e) {
    if (!dragRef.current.active) return;
    const dy = e.clientY - dragRef.current.startY;
    setDragY(Math.max(0, dy));
  }
  function onPointerUp() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (dragY > 90) onClose();
    else setDragY(0);
  }

  return (
    <div className="absolute inset-0 z-50" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      {/* light scrim — Jalur Karierku stays visible above the sheet */}
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(26,22,18,.18)" }} />
      <div
        className="toast-in"
        style={{
          position: "relative",
          background: "var(--cream)",
          borderTopLeftRadius: 28, borderTopRightRadius: 28,
          boxShadow: "0 -18px 50px rgba(26,22,18,.22)",
          maxHeight: "76%", overflowY: "auto",
          transform: `translateY(${dragY}px)`,
          transition: dragRef.current.active ? "none" : "transform .25s var(--ease-out-quint, cubic-bezier(.22,1,.36,1))",
          paddingBottom: 20,
        }}
      >
        {/* grab handle */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          style={{ padding: "10px 0 6px", cursor: "grab", touchAction: "none" }}
        >
          <div style={{ width: 40, height: 5, borderRadius: 999, background: "var(--mist-light)", margin: "0 auto" }} />
        </div>

        <div className="px-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display" style={{ fontSize: 20, color: "var(--forest)", lineHeight: 1.2 }}>
                {trL(S.headline, lang)}
              </h3>
              <p className="mt-1 text-[13px]" style={{ color: "var(--sage)", lineHeight: 1.4 }}>
                {trL(S.sub, lang)}
              </p>
            </div>
            <button onClick={onClose} style={{ color: "var(--sage)", flexShrink: 0, marginTop: 2 }}><X size={20} /></button>
          </div>

          {/* Q1 — emoji impression (1-5) */}
          <div className="mt-4">
            <div className="text-[13px] font-semibold" style={{ color: "var(--forest)" }}>{trL(S.q1, lang)}</div>
            <div className="mt-2 flex items-end justify-between" style={{ gap: 6 }}>
              {S.emoji.map((em, i) => {
                const active = emoji === i;
                return (
                  <button key={i} onClick={() => setEmoji(i)} className="flex flex-col items-center" style={{ flex: 1 }}>
                    <span style={{
                      fontSize: active ? 34 : 28, lineHeight: 1,
                      filter: emoji != null && !active ? "grayscale(.6) opacity(.55)" : "none",
                      transform: active ? "translateY(-2px)" : "none",
                      transition: "all .18s cubic-bezier(.22,1,.36,1)",
                    }}>{em}</span>
                    <span className="mt-1.5 text-center" style={{ fontSize: 10, lineHeight: 1, color: active ? "var(--srijau-wine)" : "var(--mist-light)", fontWeight: active ? 700 : 500 }}>
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Q2 — optional open text */}
          <div className="mt-5">
            <div className="text-[13px] font-semibold" style={{ color: "var(--forest)" }}>{trL(S.q2.label, lang)}</div>
            <textarea
              value={openText} onChange={(e) => setOpenText(e.target.value)}
              placeholder={trL(S.q2.placeholder, lang)} rows={2}
              className="mt-2 w-full" style={{
                resize: "none", borderRadius: 14, border: "1px solid var(--mist)",
                background: "var(--ivory)", padding: "10px 12px", fontSize: 13.5,
                color: "var(--ink)", fontFamily: "var(--font-body)", outline: "none",
              }}
            />
          </div>

          {/* CTA — raffle stated on the button (gold, only one per screen) */}
          <button onClick={() => onSubmit({ emoji, openText })} className="btn btn-gold w-full mt-4">
            {ctaLabel} <ArrowRight size={18} strokeWidth={2.4} />
          </button>

          <button onClick={onOpenFull} className="w-full mt-3 flex items-center justify-center gap-1.5 text-[13px]" style={{ color: "var(--srijau-wine)", fontWeight: 600 }}>
            <MessageCircle size={14} /> {L("Mau bantu lebih dalam? Isi survei lengkap (3 menit)", "Want to help more? Take the full survey (3 min)")} →
          </button>

          <div className="text-center mt-3">
            <button onClick={onClose} style={{ fontSize: 11, color: "var(--mist-light)", fontWeight: 500 }}>
              {L("Lewati", "Skip")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Touchpoint B: floating feedback button ----------
function FloatingFeedback({ onClick, bottom = 96 }) {
  const lang = useLang();
  const { MessageCircle } = LucideReact;
  return (
    <button
      onClick={onClick}
      className="anim-fade-up"
      style={{
        position: "absolute", right: 14, bottom, zIndex: 28,
        display: "inline-flex", alignItems: "center", gap: 7,
        padding: "9px 14px", borderRadius: 999,
        background: "var(--cream)", border: "1.5px solid var(--gold)",
        color: "var(--forest)", fontWeight: 700, fontSize: 12.5,
        boxShadow: "var(--shadow-soft)", cursor: "pointer",
      }}
    >
      <MessageCircle size={15} color="var(--forest)" strokeWidth={2} />
      {lang === "en" ? "Your voice (3 min)" : "Suaramu (3 menit)"}
    </button>
  );
}

// ---------- Touchpoint C: exit-intent banner (desktop landing only) ----------
function ExitIntent({ onOpen }) {
  const lang = useLang();
  const L = (id, en) => (lang === "en" ? en : id);
  const { X } = LucideReact;
  const [show, setShow] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    // desktop only — coarse pointers / narrow screens skip this entirely.
    if (typeof window === "undefined") return;
    if (window.innerWidth < 940 || window.matchMedia("(pointer: coarse)").matches) return;
    function onLeave(e) {
      if (firedRef.current) return;
      if (e.clientY <= 4) { firedRef.current = true; setShow(true); }
    }
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, []);

  if (!show) return null;
  return (
    <div className="anim-fade-up" style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
      minHeight: 76, background: "var(--gold-soft)", borderBottom: "2px solid var(--gold)",
      display: "flex", alignItems: "center", gap: 16,
      padding: "12px 20px",
    }}>
      <div style={{ flex: 1, fontSize: 15, color: "#5b3f15", fontWeight: 500, lineHeight: 1.35 }}>
        {L("Sebelum pergi — bantu kami 1 menit, ", "Before you go — help us for 1 minute, ")}
        <b style={{ color: "var(--srijau-wine)" }}>{L("ikut undian hadiah", "join the prize raffle")}</b> →
      </div>
      <button onClick={() => {
        // Track the exit-intent click; the real submission happens on N15.
        kirimSurvei({
          type: "cepat",
          titik_survei: "exit_intent_click",
          tier_user: "guest",
          kesan_emoji_1_5: null,
          satu_hal_yang_kurang: "exit_intent_triggered",
          pathway_shown: "",
          persona_inferred: "",
        });
        setShow(false); onOpen();
      }} className="btn btn-leaf" style={{ padding: "10px 18px", fontSize: 14, flexShrink: 0, background: "var(--srijau-forest)", color: "var(--cream)", borderColor: "var(--srijau-forest)" }}>
        {L("Bantu kami", "Help us")}
      </button>
      <button onClick={() => setShow(false)} style={{ color: "#5b3f15", flexShrink: 0 }}><X size={20} /></button>
    </div>
  );
}

// ---------- N15: full survey page (16 questions, 2 sections) ----------
function FullSurveyScreen({ onClose }) {
  const lang = useLang();
  const L = (id, en) => (lang === "en" ? en : id);
  const { ArrowRight, ArrowLeft, Check, Gift } = LucideReact;

  const [step, setStep] = useState(0);        // 0..total-1 sections
  const [done, setDone] = useState(false);    // thank-you screen
  const [ans, setAns] = useState({});
  const [consent, setConsent] = useState(false);
  const total = SURVEY_SECTIONS.length;

  function set(key, val) { setAns(a => ({ ...a, [key]: val })); }

  async function submitFull() {
    const a = ans;
    await kirimSurvei({
      type: "lengkap",
      consent_research: consent,
      // Section 1 — demografis
      nama: a.nama || "",
      wa_nomor: a.wa || "",
      lokasi: a.lokasi || "",
      gender: a.gender || "",
      umur: a.umur || "",
      pekerjaan_aktivitas: a.pekerjaan || "",
      // Section 2 — pengalaman akses
      tahu_dari_mana: a.tahuDari || "",
      perangkat: a.perangkat || "",
      kemudahan_login_1_5: a.kemudahanLogin ?? null,
      menit_akses_pertama: a.menitAkses || "",
      kecepatan_situs_1_5: a.kecepatanSitus ?? null,
      srijau_hemat_waktu_1_5: a.hematWaktu ?? null,
      fitur_paling_dipakai: a.fiturPaling || "",
      fitur_bikin_mandek: a.fiturMandek || "",
      prioritas_perbaikan: a.prioritasPerbaikan || "",
      harapan_minggu_ini: a.harapanMingguIni || "",
      sumber: (typeof window !== "undefined" && window.location.pathname) || "direct",
    });
    setDone(true);
  }

  // ---- question renderer (plain function, NOT a component — keeps text
  // inputs from losing focus on each keystroke re-render) ----
  function renderQuestion(q) {
    const label = trL(q.q, lang);
    const val = ans[q.key];
    return (
      <div className="mb-5" key={q.key}>
        <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.3 }}>{label}</div>
        {q.caption && (
          <div className="mt-1 text-[12px]" style={{ color: "var(--sage)", lineHeight: 1.4 }}>{trL(q.caption, lang)}</div>
        )}

        {q.type === "choice" && (
          <div className="mt-2.5 flex flex-col gap-2">
            {q.options.map((o, i) => {
              const lbl = typeof o === "string" ? o : trL(o, lang);
              const active = val === lbl;
              return (
                <button key={i} onClick={() => set(q.key, lbl)} className="card text-left" style={{
                  padding: "11px 14px", display: "flex", alignItems: "center", gap: 10,
                  borderColor: active ? "var(--srijau-forest)" : "var(--mist)",
                  borderWidth: active ? 2 : 1, background: active ? "rgba(46,105,81,.06)" : "var(--ivory)",
                }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: 999, flexShrink: 0,
                    border: active ? "5px solid var(--srijau-forest)" : "2px solid var(--mist-light)",
                  }} />
                  <span style={{ fontSize: 14, color: "var(--ink)" }}>{lbl}</span>
                </button>
              );
            })}
          </div>
        )}

        {q.type === "scale" && (
          <div className="mt-3">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(n => {
                const active = val === n;
                return (
                  <button key={n} onClick={() => set(q.key, n)} className="font-display" style={{
                    flex: 1, height: 44, borderRadius: 999, fontSize: 16,
                    background: active ? "var(--gradient-srijau)" : "var(--ivory)",
                    color: active ? "var(--ivory)" : "var(--forest)",
                    border: active ? "none" : "1px solid var(--mist)",
                  }}>{n}</button>
                );
              })}
            </div>
            <div className="flex justify-between mt-1.5 text-[11px]" style={{ color: "var(--sage)" }}>
              <span>1 = {trL(q.low, lang)}</span><span>5 = {trL(q.high, lang)}</span>
            </div>
          </div>
        )}

        {q.type === "shorttext" && (
          <input value={val || ""} onChange={(e) => set(q.key, e.target.value)}
            inputMode={q.key === "wa" ? "tel" : "text"}
            placeholder={trL(q.placeholder, lang)} className="mt-2.5 w-full" style={fieldStyle} />
        )}

        {q.type === "text" && (
          <textarea value={val || ""} onChange={(e) => set(q.key, e.target.value)} rows={3}
            placeholder={trL(q.placeholder, lang)} className="mt-2.5 w-full" style={{
              resize: "none", borderRadius: 14, border: "1px solid var(--mist)", background: "var(--ivory)",
              padding: "10px 12px", fontSize: 14, color: "var(--ink)", fontFamily: "var(--font-body)", outline: "none",
            }} />
        )}
      </div>
    );
  }

  // ---- thank-you screen ----
  if (done) {
    return (
      <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
        <div className="grain anim-scale-in" style={{ position: "relative", minHeight: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "40px 28px", background: "var(--gradient-srijau)" }}>
          <div style={{ width: 72, height: 72, borderRadius: 22, background: "rgba(255,254,250,.16)", border: "1.5px solid rgba(255,254,250,.5)", display: "grid", placeItems: "center" }}>
            <span style={{ fontSize: 40 }}>🌾</span>
          </div>
          <h2 className="font-display mt-5" style={{ fontSize: 28, color: "var(--ivory)", lineHeight: 1.15, textWrap: "balance" }}>
            {L("Terima kasih. Suaramu membangun Srijau.", "Thank you. Your voice builds Srijau.")}
          </h2>

          {/* success indicator — fades in after a 400ms delay */}
          <div className="anim-fade-up mt-4 inline-flex items-center gap-2" style={{
            animationDelay: ".4s",
            background: "rgba(255,254,250,.14)", border: "1px solid rgba(255,254,250,.4)",
            borderRadius: 999, padding: "7px 14px",
          }}>
            <Check size={16} color="var(--daun-vital, #34C77B)" strokeWidth={3} />
            <span style={{ color: "var(--ivory)", fontSize: 13, fontWeight: 600 }}>
              {L("Suaramu telah masuk ke sistem kami.", "Your voice has reached our system.")}
            </span>
          </div>

          <p className="mt-4" style={{ color: "rgba(255,254,250,.88)", fontSize: 14.5, lineHeight: 1.5, maxWidth: 320 }}>
            {L("Pemenang undian diumumkan via WhatsApp dalam 7 hari kerja. Periksa pesanmu di nomor yang kamu daftarkan.",
               "Raffle winners are announced via WhatsApp within 7 business days. Check your messages on the number you registered.")}
          </p>
          <div className="mt-7 w-full" style={{ maxWidth: 300 }}>
            <button onClick={onClose} className="btn btn-leaf w-full" style={{ borderColor: "var(--cream)", color: "var(--cream)", background: "rgba(255,254,250,.08)" }}>
              {L("Kembali ke beranda", "Back to home")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const section = SURVEY_SECTIONS[step];
  const isLast = step === total - 1;

  return (
    <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
      <Header title={L("Survei Srijau", "Srijau Survey")} onBack={onClose} />

      {/* header + raffle reward strip (only on first step) */}
      {step === 0 && (
        <div className="px-5 pt-4">
          <h2 className="font-display" style={{ fontSize: 26, color: "var(--forest)", lineHeight: 1.12, letterSpacing: "-.01em" }}>
            {L("Bantu Srijau jadi ", "Help Srijau become ")}<em style={{ color: "var(--srijau-wine)" }}>{L("lebih baik", "better")}</em>
          </h2>
          <p className="mt-2 text-sm" style={{ color: "var(--ink)", lineHeight: 1.5 }}>
            {L("16 pertanyaan, sekitar 3-5 menit. Jawaban kamu langsung kami rangkum untuk mempercepat perbaikan akses & pengalaman.",
               "16 questions, about 3-5 minutes. Your answers are summarized straight away to speed up access & experience fixes.")}
          </p>
          <div className="card p-4 mt-4" style={{ background: "var(--srijau-gold-soft)", borderColor: "rgba(200,155,92,.5)" }}>
            <div className="flex items-center gap-2">
              <Gift size={17} color="#6b4a1e" />
              <div className="font-display" style={{ fontSize: 15, color: "#6b4a1e", lineHeight: 1.2 }}>{trL(REWARD_STRIP.title, lang)}</div>
            </div>
            <div className="mt-2.5 flex flex-col gap-1.5">
              {REWARD_STRIP.lines.map((ln, i) => (
                <div key={i} className="flex items-start gap-2" style={{ fontSize: 13, color: "#5b3f15", lineHeight: 1.4 }}>
                  <span style={{ color: "var(--srijau-wine)", fontWeight: 700, flexShrink: 0 }}>•</span>
                  <span>{trL(ln, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* grain progress */}
      <div className="px-5 pt-5 flex items-center gap-3">
        <GrainProgress total={total} current={step} />
        <span className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>
          {L("Bagian", "Part")} {step + 1}/{total}
        </span>
      </div>

      <div className="px-5 pt-4 pb-10">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".14em" }}>
          {trL(section.title, lang)}
        </div>
        {section.sub && (
          <div className="serif-accent mb-4 mt-1" style={{ fontSize: 17, color: "var(--forest)" }}>{trL(section.sub, lang)}</div>
        )}
        {section.questions.map((q) => renderQuestion(q))}

        {/* consent — required before submit on the last section */}
        {isLast && (
          <button onClick={() => setConsent(c => !c)} className="card text-left mt-2" style={{
            padding: "13px 14px", display: "flex", alignItems: "flex-start", gap: 11, width: "100%",
            borderColor: consent ? "var(--srijau-forest)" : "var(--mist)", borderWidth: consent ? 2 : 1,
            background: consent ? "rgba(46,105,81,.06)" : "var(--ivory)",
          }}>
            <span style={{
              width: 20, height: 20, borderRadius: 6, flexShrink: 0, marginTop: 1,
              display: "grid", placeItems: "center",
              background: consent ? "var(--srijau-forest)" : "var(--ivory)",
              border: consent ? "none" : "2px solid var(--mist-light)",
            }}>
              {consent && <Check size={14} color="var(--ivory)" strokeWidth={3} />}
            </span>
            <span style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.45 }}>
              {L("Saya setuju Srijau menyimpan jawaban saya untuk keperluan riset produk. Saya bisa minta hapus kapan saja via WhatsApp.",
                 "I agree Srijau may store my answers for product research. I can request deletion anytime via WhatsApp.")}
            </span>
          </button>
        )}
        {/* nav row — flows below the section content (not sticky) so it never
           overlaps the remaining questions when scrolling on tall viewports */}
        <div className="mt-7" style={{ display: "flex", alignItems: "stretch", gap: 10 }}>
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost" style={{ flexShrink: 0, minHeight: 50, padding: "10px 14px" }}>
              <ArrowLeft size={16} /> {L("Kembali", "Back")}
            </button>
          )}
          {isLast ? (
            <button onClick={submitFull} disabled={!consent} className="btn btn-gold" style={{ flex: 1, minWidth: 0, minHeight: 50, padding: "10px 16px", opacity: consent ? 1 : 0.5, cursor: consent ? "pointer" : "not-allowed" }}>
              <span style={{ textWrap: "balance", lineHeight: 1.2 }}>{L("Kirim suaramu — ikut undian hadiah", "Send your voice — join the raffle")}</span>
              <Check size={17} strokeWidth={2.6} style={{ flexShrink: 0 }} />
            </button>
          ) : (
            <button onClick={() => setStep(s => s + 1)} className="btn btn-leaf" style={{ flex: 1, minWidth: 0, minHeight: 50, padding: "10px 16px" }}>
              {L("Lanjut", "Continue")} <ArrowRight size={18} strokeWidth={2.4} style={{ flexShrink: 0 }} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
const fieldStyle = {
  width: "100%", borderRadius: 12, border: "1px solid var(--mist)", background: "var(--ivory)",
  padding: "11px 12px", fontSize: 14, color: "var(--ink)", fontFamily: "var(--font-body)", outline: "none",
};

// ---------- N16: survey results dashboard ----------
function SurveyResultsDashboard({ onClose }) {
  const lang = useLang();
  const L = (id, en) => (lang === "en" ? en : id);
  const R = SURVEY_RESULTS;
  const tabs = [
    { k: "summary", l: L("Ringkasan", "Summary") },
    { k: "point", l: L("Per Titik", "By touchpoint") },
    { k: "persona", l: L("Per Persona", "By persona") },
    { k: "themes", l: L("Tema Kualitatif", "Qualitative") },
  ];
  const [tab, setTab] = useState("summary");
  const maxFunnel = Math.max(...R.funnel.map(f => f.n));

  const TierBars = () => (
    <div className="flex flex-col gap-2.5">
      {R.tierDist.map((t, i) => (
        <div key={i}>
          <div className="flex justify-between text-[12px] mb-1">
            <span style={{ color: "var(--forest)", fontWeight: 600 }}>{lang === "en" ? t.en : t.name}</span>
            <span style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>{t.pct}%</span>
          </div>
          <div style={{ height: 9, borderRadius: 999, background: "var(--mist-faint)", overflow: "hidden" }} className="funnel-bar">
            <span style={{ display: "block", height: "100%", "--w": `${t.pct * 2.2}%`, width: `${t.pct * 2.2}%`, background: "var(--gradient-srijau)", borderRadius: 999 }} />
          </div>
        </div>
      ))}
    </div>
  );

  const Themes = () => (
    <div className="flex flex-col gap-3">
      {R.themes.map((th, i) => (
        <div key={i} className="card p-4 flex items-start gap-3">
          <div className="font-display" style={{ fontSize: 22, color: "var(--srijau-wine)", lineHeight: 1, flexShrink: 0 }}>{th.n}</div>
          <div>
            <div className="serif-accent" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.3 }}>"{trL(th.t, lang)}"</div>
            <div className="text-[11px] mt-1" style={{ color: "var(--sage)" }}>{L("sebutan", "mentions")}</div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="absolute inset-0 z-50 scroll-area" style={{ background: "var(--cream)" }}>
      <Header title={L("Hasil Survei", "Survey Results")} onBack={onClose} />

      <div className="px-5 pt-3">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--srijau-wine)", fontWeight: 700, letterSpacing: ".14em" }}>
          {L("Litmus test · ringkasan", "Litmus test · overview")}
        </div>
        <h2 className="font-display mt-1" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.15 }}>
          {L("Kami membaca, lalu bertindak.", "We read, then we act.")}
        </h2>
      </div>

      {/* tabs */}
      <div className="snap-x px-5 mt-4" style={{ gap: 8 }}>
        {tabs.map(tb => (
          <button key={tb.k} onClick={() => setTab(tb.k)} className="pill" style={{
            background: tab === tb.k ? "var(--forest)" : "var(--ivory)",
            color: tab === tb.k ? "var(--cream)" : "var(--forest)",
            borderColor: tab === tb.k ? "var(--forest)" : "var(--mist)",
            whiteSpace: "nowrap",
          }}>{tb.l}</button>
        ))}
      </div>

      <div className="px-5 pt-5 pb-10">
        {/* big stats — always visible */}
        <div className="grid grid-cols-2 gap-3">
          {R.stats.map((s, i) => (
            <div key={i} className="card p-4">
              <div className="font-display" style={{ fontSize: 28, color: "var(--srijau-wine)", lineHeight: 1 }}>{s.value}</div>
              <div className="text-[12px] mt-1.5" style={{ color: "var(--forest)", fontWeight: 600, lineHeight: 1.2 }}>{trL(s.label, lang)}</div>
              <div className="text-[10px] mt-0.5 uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 600 }}>{trL(s.note, lang)}</div>
            </div>
          ))}
        </div>

        {tab === "summary" && (
          <div className="mt-6 flex flex-col gap-6">
            <div>
              <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Tier paling diminati", "Most-wanted tier")}</div>
              <TierBars />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Tema teratas", "Top themes")}</div>
              <Themes />
            </div>
          </div>
        )}

        {tab === "point" && (
          <div className="mt-6">
            <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Responden per titik survei", "Respondents per touchpoint")}</div>
            <div className="flex flex-col gap-3">
              {R.funnel.map((f, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span style={{ color: "var(--forest)", fontWeight: 600 }}>{trL(f.point, lang)}</span>
                    <span style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>{f.n}</span>
                  </div>
                  <div style={{ height: 14, borderRadius: 999, background: "var(--mist-faint)", overflow: "hidden" }} className="funnel-bar">
                    <span style={{ display: "block", height: "100%", "--w": `${(f.n / maxFunnel) * 100}%`, width: `${(f.n / maxFunnel) * 100}%`, background: "var(--gradient-srijau)", borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "persona" && (
          <div className="mt-6 flex flex-col gap-3">
            <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Sinyal per persona", "Signal by persona")}</div>
            {R.perPersona.map((p, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="font-display" style={{ fontSize: 17, color: "var(--forest)" }}>{p.name}</div>
                  <span className="pill pill-gold" style={{ fontSize: 10 }}>{p.tier}</span>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  {[
                    { v: p.n, l: L("responden", "respondents") },
                    { v: `+${p.nps}`, l: "NPS" },
                    { v: `${p.pay}%`, l: L("mau bayar", "will pay") },
                  ].map((m, j) => (
                    <div key={j}>
                      <div className="font-display" style={{ fontSize: 19, color: "var(--srijau-wine)", lineHeight: 1 }}>{m.v}</div>
                      <div className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: "var(--sage)", fontWeight: 600 }}>{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "themes" && (
          <div className="mt-6">
            <div className="text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--sage)", fontWeight: 700 }}>{L("Dari pertanyaan terbuka", "From open-ended answers")}</div>
            <Themes />
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  SurveySheet, FloatingFeedback, ExitIntent, FullSurveyScreen, SurveyResultsDashboard,
});
