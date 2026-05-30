// journey2.jsx — Phase 3: transparent matchmaking + outcome validation.

// ============================ MATCHMAKING SECTION ===========================
// Rendered inside My Journey. Active for Akselerasi+; a locked teaser otherwise.
function MatchmakingSection({ tierId, lang, onOpenMatch, onLocked }) {
  const t = useT();
  const { Sparkles, Lock, ChevronRight, MapPin } = LucideReact;
  const active = tierHasCap(tierId, "active_match");
  const shown = MATCHES.slice(0, active ? 5 : 2);

  return (
    <section className="px-5 mt-5">
      <div className="flex items-center justify-between mb-2.5">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
          {t("Matchmaking minggu ini")}
        </div>
        {active
          ? <span className="pill pill-gold" style={{ fontSize: 10 }}><Sparkles size={11} /> 5 {t("match baru minggu ini")}</span>
          : <span className="pill" style={{ fontSize: 10 }}><Lock size={10} /> {t("Akselerasi+")}</span>}
      </div>

      {!active && (
        <div className="card p-3.5 mb-2.5" style={{
          background: "linear-gradient(180deg, rgba(123,45,63,.06) 0%, var(--ivory) 90%)",
          borderColor: "rgba(123,45,63,.2)",
        }}>
          <div className="text-sm" style={{ color: "var(--ink)" }}>
            {t("Aktifkan matchmaking aktif — 5 lowongan dipersonalisasi tiap minggu, langsung ke sini.")}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        {shown.map((m, i) => {
          const locked = !active && i >= 1; // free/pemula: blur all but the first
          return (
            <button
              key={m.id}
              onClick={() => locked ? onLocked() : onOpenMatch(m)}
              className="card w-full text-left p-3.5 flex items-center gap-3 anim-fade-up relative overflow-hidden"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* mini dynamic ring */}
              <div style={{
                width: 46, height: 46, borderRadius: 999, flexShrink: 0, position: "relative",
                background: `conic-gradient(var(--gold) ${m.match}%, rgba(200,155,92,.16) 0)`,
                display: "grid", placeItems: "center",
              }}>
                <div style={{
                  position: "absolute", inset: 4, borderRadius: 999, background: "var(--ivory)",
                }} />
                <span className="font-display" style={{ position: "relative", fontSize: 13, color: "var(--forest)" }}>{m.match}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700, lineHeight: 1.2 }}>{m.title}</div>
                <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "var(--leaf)" }}>
                  {m.org} · <MapPin size={11} /> {m.city}
                </div>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {m.chips.map((c) => (
                    <span key={c} className="pill pill-leaf" style={{ fontSize: 9, padding: "2px 7px" }}>{c}</span>
                  ))}
                </div>
              </div>
              {locked
                ? <Lock size={16} color="var(--sage)" />
                : <ChevronRight size={18} color="var(--clay)" />}
              {locked && (
                <div style={{
                  position: "absolute", inset: 0, background: "rgba(250,246,240,.55)",
                  backdropFilter: "blur(2px)",
                }} />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ============================ MATCH DETAIL "Mengapa kamu cocok?" ===========================
function MatchDetailSheet({ match, tierId, lang, onClose, onSave, onApply, onAskMentor }) {
  const t = useT();
  const { X, MapPin, Check, MessageCircle, Bookmark } = LucideReact;
  const canMentor = tierHasCap(tierId, "active_match"); // Tanya Mentor → Akselerasi+

  return (
    <div className="absolute inset-0 z-[55]" style={{ background: "var(--cream)" }}>
      <Header title={t("Mengapa kamu cocok?")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 110 }}>
        {/* hero ring */}
        <section className="relative px-5 pt-5 pb-6 text-center overflow-hidden">
          <div className="blob" style={{
            width: 300, height: 250, top: -50, left: "50%", marginLeft: -150,
            background: "radial-gradient(circle, rgba(200,155,92,.26), transparent 70%)",
          }} />
          <div className="relative">
            <div className="flex justify-center anim-scale-in">
              <div className="match-ring" style={{ "--p": match.match, width: 140, height: 140 }}>
                <div className="inner">
                  <div className="font-display" style={{ fontSize: 34, lineHeight: 1, color: "var(--forest)" }}>
                    {match.match}<span style={{ fontSize: 18, color: "var(--srijau-wine)" }}>%</span>
                  </div>
                  <div className="text-[9px] uppercase tracking-wider mt-0.5" style={{ color: "var(--sage)", fontWeight: 700 }}>
                    {t("Skor kecocokan")}
                  </div>
                </div>
              </div>
            </div>
            <h1 className="font-display mt-3" style={{ fontSize: 22, color: "var(--forest)", lineHeight: 1.15, letterSpacing: "-.01em" }}>
              {match.title}
            </h1>
            <div className="text-sm mt-0.5 flex items-center justify-center gap-1" style={{ color: "var(--leaf)" }}>
              {match.org} · <MapPin size={12} /> {match.city}
            </div>
          </div>
        </section>

        {/* narrative */}
        <section className="px-5">
          <div className="card p-4" style={{ background: "rgba(46,105,81,.06)", borderColor: "rgba(46,105,81,.18)" }}>
            <div className="serif-accent" style={{ fontSize: 18, color: "var(--srijau-wine)", lineHeight: 1.3 }}>
              "{lang === "en" ? match.enWhy : match.why}"
            </div>
          </div>
        </section>

        {/* score breakdown bars */}
        <section className="px-5 mt-5">
          <div className="text-[11px] uppercase tracking-wider mb-2.5" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Rincian skor")}
          </div>
          <div className="card p-4 flex flex-col gap-3">
            {(() => {
              const top = Math.max(...SCORE_DIMS.map(d => match.breakdown[d.key]));
              return SCORE_DIMS.map((d) => {
                const v = match.breakdown[d.key];
                const isTop = v === top;
                return (
                  <div key={d.key}>
                    <div className="flex items-baseline justify-between mb-1">
                      <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>
                        {lang === "en" ? d.en : d.label}
                        <span style={{ color: "var(--sage)", fontWeight: 500, fontSize: 11 }}> · {d.weight}%</span>
                      </div>
                      <div className="font-display" style={{ fontSize: 15, color: isTop ? "var(--srijau-wine)" : "var(--forest)" }}>{v}</div>
                    </div>
                    <div className="funnel-bar" style={{ height: 8, borderRadius: 999, background: "var(--mist)", overflow: "hidden" }}>
                      <span style={{
                        display: "block", height: "100%", "--w": `${v}%`, borderRadius: 999,
                        background: isTop
                          ? "linear-gradient(90deg, var(--gold) 0%, var(--srijau-wine) 120%)"
                          : "linear-gradient(90deg, var(--leaf) 0%, var(--forest) 100%)",
                      }} />
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </section>
      </div>

      {/* 3 actions — sticky footer */}
      <div className="absolute left-0 right-0 bottom-0 px-5 py-3 grid grid-cols-3 gap-2" style={{
        background: "linear-gradient(180deg, rgba(250,246,240,0) 0%, var(--cream) 35%)",
      }}>
        <button onClick={onSave} className="btn btn-leaf" style={{ padding: "12px 6px", fontSize: 13 }}>
          <Bookmark size={15} /> {t("Simpan")}
        </button>
        <button onClick={() => onApply(match)} className="btn btn-gold" style={{ padding: "12px 6px", fontSize: 13 }}>
          {t("Lamar")}
        </button>
        <button onClick={() => onAskMentor(match)} className="btn" style={{
          padding: "12px 6px", fontSize: 13,
          background: canMentor ? "var(--srijau-forest)" : "var(--mist)",
          color: canMentor ? "var(--ivory)" : "var(--sage)",
        }}>
          <MessageCircle size={15} /> {t("Tanya Mentor")}
        </button>
      </div>
    </div>
  );
}

// ============================ HASIL & VALIDASI ===========================
function ResultsValidationScreen({ tierId, name, lang, onClose, onVerify, onCertificate, onShare }) {
  const t = useT();
  const { Check, Clock, ShieldCheck, Award, Share2 } = LucideReact;
  const canVerify = tierHasCap(tierId, "verify");
  const [verified, setVerified] = useState(() => OUTCOMES.map(o => o.status === "verified"));

  return (
    <div className="absolute inset-0 z-40" style={{ background: "var(--cream)" }}>
      <Header title={t("Hasil & Validasi")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 40 }}>
        <section className="px-5 pt-5">
          <div className="text-xs uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
            {t("Titik North Star")}
          </div>
          <h1 className="font-display mt-1" style={{ fontSize: 24, color: "var(--forest)", lineHeight: 1.15, letterSpacing: "-.01em" }}>
            {t("Kami lacak")} <em style={{ color: "var(--srijau-wine)" }}>{t("hasil nyata")}</em>{t(", bukan klik.")}
          </h1>
        </section>

        {/* timeline */}
        <section className="px-5 pt-5">
          <div className="flex flex-col">
            {OUTCOMES.map((o, i) => {
              const isVerified = verified[i];
              return (
                <div key={i} className="flex gap-3">
                  {/* rail */}
                  <div className="flex flex-col items-center" style={{ width: 28 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 999, flexShrink: 0,
                      background: isVerified ? "var(--srijau-forest)" : "var(--gold-soft)",
                      color: isVerified ? "var(--ivory)" : "#6b4a1e",
                      display: "grid", placeItems: "center",
                    }}>
                      {isVerified ? <ShieldCheck size={15} /> : <Clock size={14} />}
                    </div>
                    {i < OUTCOMES.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--mist)", minHeight: 28 }} />}
                  </div>
                  {/* card */}
                  <div className="card p-3.5 mb-3 flex-1" style={{
                    borderColor: isVerified ? "rgba(46,105,81,.3)" : "var(--mist)",
                  }}>
                    <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>
                      {lang === "en" ? o.enAt : o.at}
                    </div>
                    <div className="text-sm mt-0.5" style={{ color: "var(--forest)", fontWeight: 700, lineHeight: 1.25 }}>
                      {lang === "en" ? o.enLabel : o.label}
                    </div>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      {isVerified ? (
                        <span className="pill pill-leaf" style={{ fontSize: 10 }}>
                          <ShieldCheck size={11} /> {t("Terverifikasi")} {o.by ? `· ${o.by}` : ""}
                        </span>
                      ) : (
                        <>
                          <span className="pill" style={{ fontSize: 10 }}>{t("Dilaporkan sendiri")}</span>
                          {canVerify ? (
                            <button onClick={() => { setVerified(v => v.map((x, j) => j === i ? true : x)); onVerify && onVerify(i); }}
                              className="pill pill-clay" style={{ fontSize: 10, cursor: "pointer" }}>
                              {t("Minta verifikasi")} →
                            </button>
                          ) : (
                            <span className="pill" style={{ fontSize: 10, color: "var(--sage)" }}>🔒 {t("Berbayar")}</span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* certificate CTA */}
        {verified.some(Boolean) && (
          <section className="px-5 mt-2">
            <div className="card p-4" style={{
              background: "linear-gradient(180deg, rgba(232,200,150,.25) 0%, var(--ivory) 85%)",
              borderColor: "rgba(200,155,92,.4)",
            }}>
              <div className="flex items-center gap-2">
                <Award size={20} color="var(--gold)" />
                <div className="font-display" style={{ fontSize: 16, color: "var(--forest)" }}>
                  {t("Sertifikat Outcome")}
                </div>
              </div>
              <p className="text-sm mt-1.5" style={{ color: "var(--ink)" }}>
                {t("Outcome terverifikasimu layak dirayakan. Unduh sertifikat resmi Srijau.")}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <GoldButton onClick={onCertificate} full>{t("Lihat sertifikat")}</GoldButton>
                <button onClick={onShare} className="btn btn-leaf">
                  <Share2 size={15} /> {t("Bagikan cerita kamu")}
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ============================ OUTCOME CERTIFICATE ===========================
function CertificateModal({ name, lang, onClose }) {
  const t = useT();
  const { X, ShieldCheck } = LucideReact;
  const verified = OUTCOMES.filter(o => o.status === "verified");
  const headline = verified[verified.length - 1];
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-5" style={{ background: "rgba(26,22,18,.55)" }}>
      <div className="anim-scale-in w-full" style={{ maxWidth: 340 }}>
        <div className="relative" style={{
          background: "var(--ivory)", borderRadius: 20,
          border: "2px solid var(--gold)", padding: "28px 24px",
          boxShadow: "0 24px 60px rgba(26,22,18,.4)",
        }}>
          {/* corner flourishes */}
          <div className="grain" style={{ position: "absolute", inset: 0, borderRadius: 18 }} />
          <button onClick={onClose} className="absolute" style={{ top: 12, right: 12, color: "var(--sage)" }}><X size={18} /></button>
          <div className="relative text-center">
            <div className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>
              Srijau · DeCarbonHub
            </div>
            <div className="serif-accent mt-3" style={{ fontSize: 24, color: "var(--forest)", lineHeight: 1.2 }}>
              {t("Sertifikat Hasil")}
            </div>
            <div className="text-xs mt-2" style={{ color: "var(--sage)" }}>{t("Diberikan kepada")}</div>
            <div className="font-display mt-1" style={{ fontSize: 28, color: "var(--srijau-wine)", letterSpacing: "-.01em" }}>
              {name}
            </div>
            <div className="text-sm mt-3" style={{ color: "var(--ink)", lineHeight: 1.45 }}>
              {t("atas tercapainya outcome")}
            </div>
            <div className="serif-accent mt-1" style={{ fontSize: 17, color: "var(--forest)", lineHeight: 1.3 }}>
              "{lang === "en" ? headline.enLabel : headline.label}"
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              <div style={{
                width: 44, height: 44, borderRadius: 999, background: "var(--srijau-forest)",
                color: "var(--ivory)", display: "grid", placeItems: "center",
                boxShadow: "var(--shadow-glow-forest)",
              }}>
                <ShieldCheck size={22} />
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--srijau-forest)", fontWeight: 700 }}>
                  {t("Terverifikasi")}
                </div>
                <div className="text-xs" style={{ color: "var(--ink)" }}>{headline.by} · 12 Mei 2026</div>
              </div>
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div className="text-left">
                <div className="serif-accent" style={{ fontSize: 18, color: "var(--forest)" }}>Srijau</div>
                <div style={{ height: 1, width: 80, background: "var(--mist-light)", marginTop: 2 }} />
                <div className="text-[9px] mt-1" style={{ color: "var(--sage)" }}>{t("With honor by Srijau Team")}</div>
              </div>
              <div style={{
                width: 40, height: 40, borderRadius: 999, border: "1.5px dashed var(--gold)",
                display: "grid", placeItems: "center", color: "var(--gold)", fontSize: 9, fontWeight: 700, textAlign: "center",
              }}>✓ 2026</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  MatchmakingSection, MatchDetailSheet, ResultsValidationScreen, CertificateModal,
});