// ops.jsx — Value-Stream / Flow dashboard.
// Treats the 10-stage journey as an operations system and lets a partner /
// judge see lead time, cycle time, throughput, capacity & the bottleneck —
// and how the tiered acceleration layer improves each.

function OpsScreen({ onBack }) {
  const t = useT();
  const lang = useLang();
  const { Clock, TrendingUp, AlertTriangle, Zap, Layers, ArrowDown, Activity, Gauge, ArrowRight } = LucideReact;

  const [mode, setMode] = useState("current"); // current | optimized
  const stream = VALUE_STREAM[mode];
  const kpi = streamKpis(stream);
  const baseKpi = streamKpis(VALUE_STREAM.current);
  const optKpi = streamKpis(VALUE_STREAM.optimized);

  const maxIn = VALUE_STREAM.current[0].in;
  const L = (id, en) => (lang === "en" ? en : id);

  function Delta({ from, to, lowerIsBetter = false, unit = "" }) {
    if (from === to) return null;
    const better = lowerIsBetter ? to < from : to > from;
    const Arrow = lowerIsBetter ? ArrowDown : TrendingUp;
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px]" style={{
        color: better ? "var(--leaf)" : "var(--clay)", fontWeight: 700,
      }}>
        <Arrow size={11} /> {to}{unit}
      </span>
    );
  }

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <Header title={L("Aliran Nilai", "Value Stream")} onBack={onBack} />

      <section className="px-5 pt-5">
        <div className="text-xs uppercase tracking-wider" style={{ color: "var(--clay)", fontWeight: 700 }}>
          {L("Operasi funnel", "Funnel operations")}
        </div>
        <h1 className="font-display mt-1" style={{ fontSize: 25, color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.15 }}>
          {L("Perjalanan sebagai", "The journey as a")}{" "}
          <em style={{ color: "var(--clay)", fontStyle: "italic" }}>{L("sistem aliran", "flow system")}</em>.
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--ink)" }}>
          {L(
            "10 tahap, satu pipeline. Kami kelola lead time, throughput, cycle time, kapasitas, dan bottleneck — bukan sekadar klik.",
            "10 stages, one pipeline. We manage lead time, throughput, cycle time, capacity & the bottleneck — not just clicks."
          )}
        </p>
      </section>

      {/* Mode toggle */}
      <section className="px-5 pt-4">
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          padding: 4, background: "var(--paper)", borderRadius: 14, border: "1px solid var(--mist)",
        }}>
          {[
            { k: "current",   label: L("Saat ini", "Current") },
            { k: "optimized", label: L("Setelah optimasi", "Optimized") },
          ].map((o) => (
            <button key={o.k} onClick={() => setMode(o.k)} style={{
              padding: "10px 8px", borderRadius: 10, fontSize: 13, fontWeight: 700,
              background: mode === o.k ? (o.k === "optimized" ? "var(--forest)" : "var(--cream)") : "transparent",
              color: mode === o.k ? (o.k === "optimized" ? "var(--cream)" : "var(--forest)") : "var(--sage)",
              boxShadow: mode === o.k ? "0 2px 8px rgba(22,64,46,.10)" : "none",
              transition: "all .2s ease",
            }}>
              {o.label}
            </button>
          ))}
        </div>
      </section>

      {/* KPI cards */}
      <section className="px-5 pt-4 grid grid-cols-2 gap-3">
        <KpiCard
          icon={<Clock size={16} color="var(--clay)" />}
          label={L("Lead time end-to-end", "End-to-end lead time")}
          value={`${kpi.leadTime} ${L("hari", "days")}`}
          foot={mode === "optimized"
            ? <span style={{ color: "var(--leaf)", fontWeight: 700 }}>−{baseKpi.leadTime - optKpi.leadTime} {L("hari", "days")}</span>
            : <span style={{ color: "var(--sage)" }}>{L("Discovery → Outcome", "Discovery → Outcome")}</span>}
        />
        <KpiCard
          icon={<Activity size={16} color="var(--leaf)" />}
          label={L("Outcome / bulan", "Outcomes / month")}
          value={kpi.outcomes.toLocaleString("id-ID")}
          foot={mode === "optimized"
            ? <span style={{ color: "var(--leaf)", fontWeight: 700 }}>+{Math.round(((optKpi.outcomes - baseKpi.outcomes) / baseKpi.outcomes) * 100)}%</span>
            : <span style={{ color: "var(--sage)" }}>{L("throughput akhir", "final throughput")}</span>}
        />
        <KpiCard
          icon={<TrendingUp size={16} color="var(--leaf)" />}
          label={L("Konversi end-to-end", "End-to-end conversion")}
          value={`${kpi.e2eConversion}%`}
          foot={mode === "optimized"
            ? <span style={{ color: "var(--leaf)", fontWeight: 700 }}>+{(optKpi.e2eConversion - baseKpi.e2eConversion).toFixed(1)}pp</span>
            : <span style={{ color: "var(--sage)" }}>{L("dari 10.000", "of 10,000")}</span>}
        />
        <KpiCard
          icon={<AlertTriangle size={16} color="var(--clay)" />}
          label={L("Bottleneck", "Bottleneck")}
          value={kpi.bottleneck ? kpi.bottleneck.stage.split(" ")[0] : "—"}
          foot={kpi.util
            ? <span style={{ color: kpi.util > 100 ? "var(--clay)" : "var(--leaf)", fontWeight: 700 }}>
                {kpi.util}% {L("utilisasi", "utilization")}
              </span>
            : <span style={{ color: "var(--sage)" }}>{L("kapasitas elastis", "elastic capacity")}</span>}
        />
      </section>

      {/* Value-stream map */}
      <section className="px-5 pt-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>
            {L("Peta aliran 10 tahap", "10-stage flow map")}
          </h2>
          <span className="text-[11px]" style={{ color: "var(--sage)" }}>{L("masuk → keluar / bln", "in → out / mo")}</span>
        </div>

        <div className="flex flex-col">
          {stream.map((s, i) => {
            const conv = Math.round((s.out / s.in) * 100);
            const w = (s.in / maxIn) * 100;
            const isBottleneck = !!s.bottleneck;
            const overCap = s.capacity && s.in > s.capacity;
            const curStage = VALUE_STREAM.current.find(x => x.key === s.key);
            return (
              <div key={s.key}>
                <div
                  className="card p-3.5 anim-fade-up relative overflow-hidden"
                  style={{
                    animationDelay: `${i * 45}ms`,
                    borderColor: isBottleneck ? "rgba(194,106,69,.55)" : "var(--mist)",
                    background: isBottleneck
                      ? "linear-gradient(180deg, rgba(194,106,69,.10) 0%, var(--cream) 80%)"
                      : "var(--cream)",
                  }}
                >
                  {isBottleneck && (
                    <div className="absolute top-0 right-0 flex items-center gap-1 px-2.5 py-1" style={{
                      background: "var(--clay)", color: "var(--cream)", fontSize: 10, fontWeight: 700,
                      borderBottomLeftRadius: 12, letterSpacing: ".04em",
                    }}>
                      <AlertTriangle size={11} /> {L("BOTTLENECK", "BOTTLENECK")}
                    </div>
                  )}

                  <div className="flex items-baseline justify-between gap-2 pr-16">
                    <div className="flex items-center gap-2">
                      <div className="font-display" style={{
                        fontSize: 13, width: 22, height: 22, borderRadius: 999,
                        background: s.human ? "rgba(194,106,69,.15)" : "rgba(46,107,79,.12)",
                        color: s.human ? "var(--clay)" : "var(--leaf)",
                        display: "grid", placeItems: "center", flexShrink: 0,
                      }}>{i + 1}</div>
                      <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700 }}>{s.stage}</div>
                    </div>
                    <div className="font-display" style={{ fontSize: 14, color: "var(--forest)" }}>
                      {s.in.toLocaleString("id-ID")} <span style={{ color: "var(--sage)" }}>→</span> {s.out.toLocaleString("id-ID")}
                    </div>
                  </div>

                  {/* throughput bar with conversion */}
                  <div className="mt-2 funnel-bar" style={{ height: 10, borderRadius: 999, background: "var(--mist)", overflow: "hidden" }}>
                    <span style={{
                      display: "block", height: "100%", "--w": `${w}%`,
                      background: isBottleneck
                        ? "linear-gradient(90deg, var(--clay) 0%, var(--gold) 100%)"
                        : "linear-gradient(90deg, var(--leaf) 0%, var(--forest) 100%)",
                      borderRadius: 999,
                    }} />
                  </div>

                  {/* metric chips */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="pill" style={{ fontSize: 10, padding: "3px 8px" }}>
                      <Clock size={10} /> {L("cycle", "cycle")} {s.cycleDays}{L("h", "d")}
                      {mode === "optimized" && curStage && curStage.cycleDays !== s.cycleDays && (
                        <em style={{ fontStyle: "normal", color: "var(--leaf)", fontWeight: 700, marginLeft: 2 }}>
                          (−{curStage.cycleDays - s.cycleDays})
                        </em>
                      )}
                    </span>
                    <span className="pill" style={{ fontSize: 10, padding: "3px 8px" }}>
                      <Layers size={10} /> WIP {s.wip}
                    </span>
                    <span className="pill" style={{
                      fontSize: 10, padding: "3px 8px",
                      background: conv >= 70 ? "rgba(46,107,79,.10)" : conv >= 50 ? "var(--gold-soft)" : "rgba(194,106,69,.12)",
                      borderColor: "transparent",
                      color: conv >= 70 ? "var(--forest)" : conv >= 50 ? "#6b4a06" : "#6b3a23",
                    }}>
                      {conv}% {L("lolos", "pass")}
                    </span>
                    {s.capacity && (
                      <span className="pill" style={{
                        fontSize: 10, padding: "3px 8px",
                        background: overCap ? "rgba(194,106,69,.12)" : "rgba(46,107,79,.10)",
                        borderColor: "transparent",
                        color: overCap ? "#6b3a23" : "var(--forest)",
                      }}>
                        <Gauge size={10} /> {L("kap", "cap")} {s.capacity.toLocaleString("id-ID")}{overCap ? " ⚠" : ""}
                      </span>
                    )}
                    {!s.capacity && (
                      <span className="pill pill-leaf" style={{ fontSize: 10, padding: "3px 8px" }}>
                        <Zap size={10} /> {L("elastis", "elastic")}
                      </span>
                    )}
                  </div>

                  {s.note && (
                    <div className="mt-2 text-[11px]" style={{ color: "var(--sage)" }}>{s.note}</div>
                  )}
                </div>

                {i < stream.length - 1 && (
                  <div className="flex justify-center" style={{ height: 14 }}>
                    <ArrowDown size={14} color="var(--sage)" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Levers */}
      <section className="px-5 pt-7">
        <div className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--clay)", fontWeight: 700 }}>
          {L("Tuas percepatan", "Acceleration levers")}
        </div>
        <h2 className="font-display mb-3" style={{ fontSize: 19, color: "var(--forest)" }}>
          {L("Bagaimana tier menyembuhkan aliran", "How tiers heal the flow")}
        </h2>
        <div className="flex flex-col gap-2.5">
          {LEVERS.map((lv, i) => (
            <div key={lv.key} className="card p-3.5 anim-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div style={{
                    width: 30, height: 30, borderRadius: 9, flexShrink: 0,
                    background: "var(--gold-soft)", color: "#6b4a06",
                    display: "grid", placeItems: "center",
                  }}>
                    <Zap size={15} />
                  </div>
                  <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 700, lineHeight: 1.2 }}>
                    {lang === "en" ? lv.en.title : lv.title}
                  </div>
                </div>
                <span className="pill pill-gold" style={{ fontSize: 9, padding: "3px 7px", flexShrink: 0 }}>{lv.tier}</span>
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}>
                {lang === "en" ? lv.en.metric : lv.metric}
              </div>
              <div className="mt-0.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.4 }}>
                {lang === "en" ? lv.en.effect : lv.effect}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Takeaway */}
      <section className="px-5 pt-6">
        <div className="card p-4" style={{ background: "var(--forest)", borderColor: "transparent" }}>
          <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--gold-soft)", fontWeight: 700 }}>
            {L("Intinya", "Bottom line")}
          </div>
          <div className="font-display mt-1" style={{ fontSize: 18, color: "var(--cream)", lineHeight: 1.3 }}>
            {L(
              "Lead time turun 118 → 94 hari, outcome/bln naik 3,2×, dan bottleneck bergeser dari kapasitas manusia ke verifikasi async yang bisa diparalelkan.",
              "Lead time drops 118 → 94 days, monthly outcomes rise 3.2×, and the bottleneck shifts from human capacity to async verification we can parallelize."
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function KpiCard({ icon, label, value, foot }) {
  return (
    <div className="card p-3.5">
      <div className="flex items-center gap-1.5">{icon}
        <div className="text-[10px] uppercase tracking-wider" style={{ color: "var(--sage)", fontWeight: 700, lineHeight: 1.1 }}>{label}</div>
      </div>
      <div className="font-display mt-1.5" style={{ fontSize: 24, color: "var(--forest)", lineHeight: 1, letterSpacing: "-.01em" }}>{value}</div>
      <div className="mt-1">{foot}</div>
    </div>
  );
}

Object.assign(window, { OpsScreen, KpiCard });