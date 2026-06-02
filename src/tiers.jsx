// tiers.jsx — Tier Comparison screen + Paywall sheet.

// Split a "id|en" comparison value into the active-language string.
function _cellText(v, lang) {
  if (typeof v !== "string") return v;
  const [id, en] = v.split("|");
  return lang === "en" && en ? en : id;
}

// ============================ TIER COMPARISON ===========================
function TierComparisonScreen({ currentTierId, lang, onClose, onChoose }) {
  const t = useT();
  const { Check, Minus, ArrowRight } = LucideReact;
  const [sel, setSel] = useState(currentTierId === "gratis" ? "akselerasi" : currentTierId);

  return (
    <div className="absolute inset-0 z-50" style={{ background: "var(--cream)" }}>
      <Header title={t("Bandingkan paket")} onBack={onClose} />
      <div className="scroll-area" style={{ height: "calc(100% - 56px)", paddingBottom: 32 }}>
        <section className="px-5 pt-4">
          <div className="text-xs uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
            {t("Empat tingkat, satu misi")}
          </div>
          <h1 className="font-display mt-1" style={{ fontSize: 23, color: "var(--forest)", lineHeight: 1.15, letterSpacing: "-.01em" }}>
            {t("Mulai")} <em style={{ color: "var(--srijau-wine)" }}>{t("gratis")}</em>. {t("Naik tingkat saat kamu siap.")}
          </h1>
        </section>

        {/* Philosophy strip */}
        <section className="px-5 pt-4 flex flex-col gap-2">
          {TIERS.map((tier) => (
            <div key={tier.id} className="flex items-center gap-2.5">
              <span style={{
                width: 9, height: 9, borderRadius: 999, background: tier.accent, flexShrink: 0,
              }} />
              <div className="text-sm" style={{ color: "var(--ink)" }}>
                <b style={{ color: "var(--forest)" }}>{lang === "en" ? tier.en : tier.name}</b>
                {" — "}
                <span className="serif-accent" style={{ color: "var(--srijau-wine)", fontSize: 16 }}>
                  {lang === "en" ? tier.enBlurb : tier.blurb}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* Matrix */}
        <section className="px-5 pt-5">
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: 360 }}>
                {/* header row */}
                <div style={{
                  display: "grid", gridTemplateColumns: "1.5fr repeat(4, minmax(0, 1fr))",
                  position: "sticky", top: 0, background: "var(--ivory)", zIndex: 2,
                  borderBottom: "1px solid var(--mist)",
                }}>
                  <div />
                  {TIERS.map((tier) => (
                    <div key={tier.id} className="text-center py-2 px-1 relative" style={{
                      background: tier.popular ? "rgba(232,200,150,.22)" : "transparent",
                    }}>
                      {tier.popular && (
                        <div style={{
                          position: "absolute", top: 0, left: 0, right: 0, height: 3,
                          background: "var(--gold)",
                        }} />
                      )}
                      <div className="font-display" style={{ fontSize: 12.5, color: "var(--forest)", lineHeight: 1 }}>
                        {lang === "en" ? tier.en : tier.name}
                      </div>
                      <div className="mt-0.5" style={{ fontSize: 9, color: "var(--srijau-wine)", fontWeight: 700 }}>
                        {tier.pricePerMonth === 0 ? "Rp 0" : `${(tier.pricePerMonth / 1000)}rb`}
                      </div>
                    </div>
                  ))}
                </div>
                {/* feature rows */}
                {COMPARISON.map((row, ri) => (
                  <div key={ri} style={{
                    display: "grid", gridTemplateColumns: "1.5fr repeat(4, minmax(0, 1fr))",
                    borderBottom: ri < COMPARISON.length - 1 ? "1px solid var(--mist)" : "none",
                    background: ri % 2 ? "rgba(241,234,224,.4)" : "transparent",
                  }}>
                    <div className="py-2 px-3 text-[11px]" style={{ color: "var(--ink)", lineHeight: 1.25, alignSelf: "center" }}>
                      {lang === "en" ? row.en : row.f}
                    </div>
                    {row.v.map((val, ci) => {
                      const isStr = typeof val === "string";
                      return (
                        <div key={ci} className="py-2 px-1 flex items-center justify-center text-center" style={{
                          background: TIERS[ci].popular ? "rgba(232,200,150,.14)" : "transparent",
                        }}>
                          {val === true ? <Check size={15} color="var(--srijau-forest)" strokeWidth={3} />
                            : val === false ? <Minus size={13} color="var(--mist-light)" />
                            : <span style={{ fontSize: 9, fontWeight: 700, color: "var(--srijau-wine)", lineHeight: 1.1 }}>{_cellText(val, lang)}</span>}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-[11px] mt-2 text-center" style={{ color: "var(--sage)" }}>
            {t("Geser tabel ke samping untuk melihat semua →")}
          </div>
        </section>

        {/* Pick a plan */}
        <section className="px-5 pt-5">
          <div className="text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--leaf)", fontWeight: 700 }}>
            {t("Pilih tingkatmu")}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TIERS.map((tier) => {
              const active = sel === tier.id;
              return (
                <button key={tier.id} onClick={() => setSel(tier.id)} className="card text-left p-3 relative" style={{
                  borderColor: active ? "var(--srijau-wine)" : "var(--mist)",
                  borderWidth: active ? 2 : 1,
                  background: active ? "rgba(123,45,63,.05)" : "var(--ivory)",
                }}>
                  <div className="font-display" style={{ fontSize: 15, color: "var(--forest)" }}>
                    {lang === "en" ? tier.en : tier.name}
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: "var(--srijau-wine)", fontWeight: 700 }}>
                    {tier.pricePerMonth === 0 ? "Rp 0" : `Rp ${tier.pricePerMonth.toLocaleString("id-ID")}/${t("bln")}`}
                  </div>
                  {tier.popular && (
                    <span className="pill pill-gold absolute" style={{ top: 8, right: 8, fontSize: 8, padding: "2px 6px" }}>★</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="px-5 mt-5 flex flex-col gap-2.5">
          <GoldButton onClick={() => onChoose(sel)} full>
            {sel === "gratis" ? t("Mulai gratis") : `${t("Pilih")} ${lang === "en" ? tierById(sel).en : tierById(sel).name}`}
          </GoldButton>
          <div className="text-center text-[11px]" style={{ color: "var(--sage)" }}>
            {t("Kamu tetap punya akses penuh ke diagnostik dan Jalur Karierku.")}
          </div>
        </section>
      </div>
    </div>
  );
}

// ============================ PAYWALL SHEET ===========================
// Non-pushy: shown only after free value is delivered. Two equal buttons.
function PaywallSheet({ cap, featureLabel, currentTierId, lang, onClose, onUpgrade, onCompare }) {
  const t = useT();
  const { Lock, Check, Sparkles } = LucideReact;
  const target = tierForCap(cap);
  const price = target.pricePerMonth === 0 ? "Rp 0" : `Rp ${target.pricePerMonth.toLocaleString("id-ID")}/${t("bln")}`;
  const tierName = lang === "en" ? target.en : target.name;

  return (
    <div className="absolute inset-0 z-[60] flex items-end" style={{ background: "rgba(26,22,18,.5)" }}>
      <div className="anim-fade-up w-full p-5 pb-7" style={{
        background: "var(--cream)", borderTopLeftRadius: 28, borderTopRightRadius: 28,
        boxShadow: "0 -10px 40px rgba(26,22,18,.22)",
      }}>
        <div className="flex justify-center mb-3">
          <div style={{ width: 40, height: 4, borderRadius: 999, background: "var(--mist)" }} />
        </div>
        <div className="flex items-center gap-2.5">
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: "var(--gradient-srijau)", color: "var(--ivory)",
            display: "grid", placeItems: "center",
          }}>
            <Sparkles size={20} />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
              {tierName} · {price}
            </div>
            <h2 className="font-display" style={{ fontSize: 19, color: "var(--forest)", lineHeight: 1.15 }}>
              {featureLabel || t("Fitur ini terbuka di tingkat berbayar")}
            </h2>
          </div>
        </div>

        {/* 3 honest rows */}
        <div className="mt-4 flex flex-col gap-2.5">
          <PaywallRow icon={<Sparkles size={15} color="var(--srijau-wine)" />} label={t("Apa yang terbuka")}
            value={featureLabel || tierName} />
          <PaywallRow icon={<Check size={15} color="var(--srijau-forest)" />} label={t("Harga")}
            value={`${price} · ${t("batal kapan saja")}`} />
          <PaywallRow icon={<Check size={15} color="var(--leaf)" />} label={t("Apa yang tetap gratis")}
            value={t("Diagnostik, Jalur Karierku, & telusur peluang")} />
        </div>

        <div className="mt-4 text-sm serif-accent" style={{ color: "var(--srijau-wine)", fontSize: 17, lineHeight: 1.3 }}>
          {t("Mentor bisa mempercepat 4×. Mau coba bulan ini?")}
        </div>

        {/* Two EQUAL buttons — no dark pattern */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button onClick={onClose} className="btn btn-leaf">{t("Tetap gratis dulu")}</button>
          <button onClick={() => onUpgrade(target.id)} className="btn btn-gold">{t("Naik tingkat")}</button>
        </div>
        <button onClick={onCompare} className="w-full mt-3 text-xs" style={{ color: "var(--sage)", fontWeight: 600 }}>
          {t("Bandingkan semua paket")}
        </button>
      </div>
    </div>
  );
}

function PaywallRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <div style={{ marginTop: 1 }}>{icon}</div>
      <div className="flex-1">
        <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700 }}>{label}</div>
        <div className="text-sm" style={{ color: "var(--ink)", lineHeight: 1.3 }}>{value}</div>
      </div>
    </div>
  );
}

Object.assign(window, { TierComparisonScreen, PaywallSheet, PaywallRow });