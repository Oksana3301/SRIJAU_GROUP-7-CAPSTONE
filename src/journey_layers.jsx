// journey_layers.jsx — v11 Progressive Disclosure. Layer 1 (Result Reveal),
// Layer 2 (Single Next Step), and Layer 3 (Quiet Beranda). Content from v8–v10
// stays intact in Layer 4 (the existing full HomeScreen); these layers only
// control WHEN it shows.

// ----- slug → friendly content maps ----------------------------------------
const BIDANG_BLURB = {
  "surya": "Bidang ini membangun infrastruktur energi bersih Indonesia. Cocok untuk kamu yang suka proyek konkret dengan dampak jangka panjang.",
  "green-finance": "Bidang ini menggabungkan keuangan dengan dampak lingkungan. Cocok untuk kamu yang detail-oriented dan ingin masuk ekosistem ekonomi hijau Indonesia.",
  "esg": "Bidang ini mengukur dampak perusahaan terhadap lingkungan dan masyarakat. Cocok untuk kamu yang suka analisis dan ingin pengaruhi keputusan korporat.",
  "fashion": "Bidang ini membangun industri fashion yang tidak mengorbankan lingkungan. Cocok untuk kamu yang punya rasa estetika dan peduli rantai pasok.",
  "sampah": "Bidang ini mengubah sampah menjadi peluang ekonomi. Cocok untuk kamu yang suka problem-solving dengan dampak komunitas langsung.",
  "konservasi": "Bidang ini melindungi dan memulihkan ekosistem alam Indonesia. Cocok untuk kamu yang suka kerja lapangan dan punya passion ke lingkungan.",
};
function bidangNameOf(slug) {
  const b = (window.BIDANG || []).find(x => x.slug === slug);
  return b ? b.name : "Green Finance";
}
function fieldToSlug(field) {
  return ({
    "Energi surya": "surya", "Green finance": "green-finance", "ESG / kebijakan": "esg",
    "Fashion lestari": "fashion", "Sampah & sirkular": "sampah", "Konservasi": "konservasi",
    "Agritek": "green-finance",
  })[field] || "green-finance";
}
function goalToLayer2(answers) {
  const g = answers && answers.goal;
  const c = answers && answers.confidence;
  if (c === "Baru mulai eksplor") return "bidang";
  if (g === "Cari pekerjaan") return "lowongan";
  if (g === "Ambil kursus" || g === "Sertifikasi") return "kursus";
  if (g === "Volunteer / kontribusi") return "mentor";
  if (g === "Buka usaha hijau") return "bidang";
  return "lowongan";
}
// best-fit picks per slug (fallback to first item)
function recJob(slug) {
  const J = window.JOBS || [];
  const map = { "green-finance": "j4", "surya": "j1", "esg": "gf_remote", "sampah": "j3", "konservasi": "j6", "fashion": "j6" };
  return J.find(j => j.id === map[slug]) || J[0];
}
function recCourse(slug) {
  const C = window.COURSES || [];
  const map = { "surya": "pv6", "esg": "esg8", "green-finance": "esg8", "fashion": "ge4", "sampah": "sus4", "konservasi": "sus4" };
  return C.find(c => c.id === map[slug]) || C[0];
}
function recMentor(slug) {
  const M = window.MENTORS || [];
  const byField = { "surya": "Energi surya", "esg": "ESG" };
  return M.find(m => m.field === byField[slug]) || M[0];
}

// ============================================================
//  LAYER 1 — Result Reveal (single screen)
// ============================================================
function ResultRevealScreen({ bidangSlug, matchPercent = 87, onLanjut, onExplore, onBack }) {
  const { ChevronLeft } = LucideReact;
  const target = matchPercent;
  const [p, setP] = useState(0);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    let raf, start;
    const dur = 1200;
    const tick = (t) => {
      if (!start) start = t;
      const k = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      setP(Math.round(eased * target));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const name = bidangNameOf(bidangSlug);
  return (
    <div className="flex flex-col h-full" style={{ background: "var(--paper)", animation: "fadeUp .3s ease both" }}>
      <div className="px-4 pt-4">
        <button onClick={() => setConfirm(true)} style={{ color: "var(--ink)", padding: 4 }}><ChevronLeft size={24} /></button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" style={{ gap: 0 }}>
        <div className="match-ring" style={{ "--p": p, width: 160, height: 160 }}>
          <div className="inner">
            <div className="font-display" style={{ fontSize: 40, lineHeight: 1, color: "var(--forest)" }}>{p}<span style={{ fontSize: 20, color: "var(--clay)" }}>%</span></div>
            <div className="text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--sage)", fontWeight: 700 }}>match</div>
          </div>
        </div>
        <div className="font-display mt-8" style={{ fontSize: 14, fontWeight: 500, color: "var(--leaf)" }}>🌱 Jalur Karierku-mu</div>
        <h1 className="font-display mt-2" style={{ fontSize: 36, fontWeight: 500, color: "var(--forest)", letterSpacing: "-.02em", lineHeight: 1.1 }}>{name}</h1>
        <p className="mt-5" style={{ fontSize: 16, lineHeight: 1.7, color: "var(--sage)", maxWidth: 320 }}>{BIDANG_BLURB[bidangSlug] || BIDANG_BLURB["green-finance"]}</p>
        <div className="mt-6 text-sm" style={{ color: "var(--clay)", fontWeight: 600 }}>Match dengan profilmu: {target}%</div>
      </div>
      <div className="px-6 pb-8 flex flex-col items-center gap-4">
        <GoldButton full onClick={onLanjut}>Lanjut ke langkah pertama →</GoldButton>
        <button onClick={onExplore} className="text-sm" style={{ color: "var(--sage)", fontWeight: 600 }}>Aku mau eksplor sendiri dulu</button>
      </div>

      {confirm && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: "rgba(26,22,18,.4)" }}>
          <div className="w-full anim-fade-up" style={{ background: "var(--cream)", borderRadius: "24px 24px 0 0", padding: "24px 20px calc(24px + env(safe-area-inset-bottom))" }}>
            <h3 className="font-display" style={{ fontSize: 19, color: "var(--forest)" }}>Yakin keluar?</h3>
            <p className="mt-1.5 text-sm" style={{ color: "var(--ink)" }}>Hasil Jalur Karierku akan tersimpan.</p>
            <div className="mt-5 flex gap-2.5">
              <button onClick={() => setConfirm(false)} className="btn btn-ghost flex-1">Batal</button>
              <button onClick={() => { setConfirm(false); onBack(); }} className="btn flex-1" style={{ background: "var(--srijau-wine)", color: "var(--ivory)" }}>Keluar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  LAYER 2 — Single Next Step (single screen)
// ============================================================
function SingleNextStepScreen({ layer2type, bidangSlug, answers, onPrimary, onAlt, onExplore, onBack }) {
  const { ChevronLeft, MapPin, ArrowRight } = LucideReact;
  const name = bidangNameOf(bidangSlug);

  // Build the focal recommendation card per type.
  let lead, card, primaryLabel, primaryRef, alts;
  if (layer2type === "kursus") {
    const c = recCourse(bidangSlug);
    lead = "Karena kamu bilang ingin “menyiapkan skill dulu”, ini paling tepat:";
    card = { title: c.title, sub: `${c.weeks} · ${c.price}`, meta: c.tags.join(" · "), why: ["Selaras dengan bidang " + name, "Cocok untuk pemula tanpa pengalaman", "Ada opsi pendanaan tersedia"], extra: "📍 Pendaftaran dibuka minggu ini" };
    primaryLabel = "Lihat detail kursus ini"; primaryRef = { type: "kursus", id: c.id, title: c.title };
    alts = [{ label: "Lihat lowongan dulu →", type: "lowongan" }, { label: "Ngobrol dengan mentor dulu →", type: "mentor" }];
  } else if (layer2type === "mentor") {
    const m = recMentor(bidangSlug);
    lead = "Karena kamu bilang ingin “dibimbing dulu”, ini paling tepat:";
    card = { title: m.name, sub: `${m.exp} · ${m.city}`, meta: "Sesi 1-on-1 · 45 menit", why: ["Berpengalaman di bidang " + name, "Bisa bantu petakan langkah pertamamu", "Slot tersedia minggu ini"], extra: "💬 Balasan dalam 24 jam" };
    primaryLabel = "Pesan sesi mentor ini"; primaryRef = { type: "mentor", id: m.id, title: m.name };
    alts = [{ label: "Pelajari " + name + " dulu →", type: "bidang" }, { label: "Lihat lowongan dulu →", type: "lowongan" }];
  } else if (layer2type === "bidang") {
    lead = "Karena kamu bilang “masih mau eksplor”, mulai dari memahami bidangnya:";
    card = { title: name, sub: "Bidang hijau · panduan pemula", meta: "Apa pekerjaannya · gaji · cara mulai", why: ["Penjelasan tanpa jargon", "Contoh peran nyata + rentang gaji", "Cerita perempuan di bidang ini"], extra: "⏱ 5 menit baca" };
    primaryLabel = "Pelajari " + name + " sekarang"; primaryRef = { type: "bidang", id: bidangSlug, title: name };
    alts = [{ label: "Lihat lowongan dulu →", type: "lowongan" }, { label: "Ngobrol dengan mentor dulu →", type: "mentor" }];
  } else { // lowongan (default)
    const j = recJob(bidangSlug);
    lead = "Karena di diagnostik kamu bilang ingin “memulai karier sekarang”, ini paling tepat:";
    card = { title: j.title, sub: `${j.org} · 🟢 ${j.verified === "mitra" ? "Verified mitra" : "Listing mitra"}`, meta: `${j.city} · ${j.workType} · ${j.commitment}`, why: ["Match dengan bidang " + name, "Tidak perlu pengalaman ESG sebelumnya", "Program training disediakan"], extra: "Range gaji: Rp 8–12 jt/bulan", posted: "📍 Diposting " + (j.posted || "baru-baru ini") };
    primaryLabel = "Lihat detail lowongan ini"; primaryRef = { type: "lowongan", id: j.id, title: j.title };
    alts = [{ label: "Pelajari " + name + " dulu →", type: "bidang" }, { label: "Ngobrol dengan mentor dulu →", type: "mentor" }];
  }

  return (
    <div className="scroll-area pb-10 flex flex-col h-full" style={{ background: "var(--paper)", animation: "fadeUp .3s ease both" }}>
      <div className="px-4 pt-4">
        <button onClick={onBack} style={{ color: "var(--ink)", padding: 4 }}><ChevronLeft size={24} /></button>
      </div>
      <div className="px-5 pt-2">
        <h1 className="font-display" style={{ fontSize: 24, fontWeight: 500, color: "var(--forest)", letterSpacing: "-.01em" }}>🎯 Langkah pertama untukmu</h1>
        <p className="mt-2 text-[15px]" style={{ color: "var(--sage)", lineHeight: 1.6 }}>{lead}</p>

        <div className="mt-5" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 22, padding: 24 }}>
          <div className="font-display" style={{ fontSize: 19, color: "var(--forest)", lineHeight: 1.2 }}>{card.title}</div>
          <div className="mt-1 text-sm" style={{ color: "var(--leaf)" }}>{card.sub}</div>
          <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px]" style={{ color: "var(--sage)" }}><MapPin size={12} /> {card.meta}</div>
          <div className="mt-4 text-[13px]" style={{ color: "var(--forest)", fontWeight: 700 }}>Kenapa ini cocok untukmu:</div>
          <ul className="mt-1.5 flex flex-col gap-1">
            {card.why.map((w, i) => <li key={i} className="flex items-start gap-2 text-[13.5px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}><span style={{ color: "var(--leaf)", marginTop: 1 }}>•</span>{w}</li>)}
          </ul>
          <div className="mt-3 text-[13px]" style={{ color: "var(--clay)", fontWeight: 600 }}>{card.extra}</div>
          {card.posted && <div className="mt-1 text-[12px]" style={{ color: "var(--sage)" }}>{card.posted}</div>}
          <div className="mt-4"><GoldButton full onClick={() => onPrimary(primaryRef)}>{primaryLabel}</GoldButton></div>
        </div>

        <div className="mt-6">
          <div className="text-sm" style={{ color: "var(--forest)", fontWeight: 600 }}>Belum siap?</div>
          <div className="mt-2.5 flex flex-col sm:flex-row gap-2.5">
            {alts.map((a, i) => (
              <button key={i} onClick={() => onAlt(a.type)} className="btn btn-leaf" style={{ flex: 1, fontSize: 13.5 }}>{a.label}</button>
            ))}
          </div>
        </div>

        <div className="mt-7 text-center">
          <button onClick={onExplore} className="text-[13px]" style={{ color: "var(--sage)", fontWeight: 600 }}>Eksplor semua opsi (lengkap) →</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
//  LAYER 3 — Quiet Beranda (3 anchor sections)
// ============================================================
function StatusStrip({ jalur }) {
  return (
    <div className="sticky top-0 z-20 px-5 py-2" style={{ background: "var(--cream)", borderBottom: "0.5px solid var(--mist)" }}>
      <div className="text-[12px] flex items-center gap-1.5" style={{ color: "var(--sage)" }}>
        📍 <span>Kamu di Beranda · Jalur Karierku: <strong style={{ color: "var(--forest)" }}>{bidangNameOf(jalur.slug)}</strong> · Tingkat: {jalur.tingkat || "Apprentice"}</span>
      </div>
    </div>
  );
}

function QuietBeranda({ name = "Sari", jalur, layer2type = "lowongan", lastItem, onOpenRaport, onNav, onExploreAll }) {
  const { ArrowRight, BookOpen, Users, Briefcase, GraduationCap, Sprout } = LucideReact;
  const slug = jalur.slug;
  // Section 3 cards = the complementary set to the Layer-2 focus.
  const all = {
    lowongan: { icon: Briefcase, title: "Lowongan cocok", cap: "Lihat peluang kerja hijau", type: "lowongan" },
    kursus: { icon: GraduationCap, title: "Kursus rekomendasi", cap: "Tingkatkan skill yang dibutuhkan", type: "kursus" },
    mentor: { icon: Users, title: "Mentor paling cocok", cap: "Dibimbing satu langkah ke depan", type: "mentor" },
    bidang: { icon: BookOpen, title: bidangNameOf(slug) + " lebih dalam", cap: "Pahami bidangmu", type: "bidang" },
  };
  const order = ["lowongan", "kursus", "mentor", "bidang"].filter(k => k !== layer2type).slice(0, 3);

  // continuity card
  const rec = recJob(slug);
  const cont = lastItem && lastItem.type ? lastItem : { type: "rekomendasi", title: rec.title, sub: rec.org };

  return (
    <div className="scroll-area pb-28" style={{ height: "100%" }}>
      <StatusStrip jalur={jalur} />
      <div className="px-5 pt-5">
        {/* Section 1 — greeting + jalur */}
        <h1 className="font-display" style={{ fontSize: 24, fontWeight: 500, color: "var(--forest)" }}>Halo {name} 👋</h1>
        <div className="card mt-3 p-4" style={{ background: "var(--cream)" }}>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700 }}><Sprout size={14} /> Jalur Karierku</div>
          <div className="font-display mt-1.5" style={{ fontSize: 18, color: "var(--forest)" }}>{bidangNameOf(slug)}</div>
          <div className="mt-1 text-[13px]" style={{ color: "var(--sage)" }}>{jalur.tingkat || "Apprentice"} · {jalur.progressToNext || 67}% ke Practitioner</div>
          <div className="mt-2.5 h-1.5 rounded-full" style={{ background: "var(--mist)" }}>
            <div style={{ width: (jalur.progressToNext || 67) + "%", height: "100%", borderRadius: 999, background: "var(--gradient-srijau)" }} />
          </div>
          <button onClick={onOpenRaport} className="mt-3 text-sm" style={{ color: "var(--leaf)", fontWeight: 600 }}>Lihat Jalur Karierku lengkap →</button>
        </div>

        {/* Section 2 — continuity */}
        <div className="mt-6">
          <div className="font-display" style={{ fontSize: 18, fontWeight: 500, color: "var(--forest)" }}>📍 Lanjut dari kemarin</div>
          <div className="card mt-2.5 p-4">
            <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.2 }}>{cont.title}</div>
            {cont.sub && <div className="text-sm mt-0.5" style={{ color: "var(--leaf)" }}>{cont.sub}</div>}
            <div className="mt-1 text-[12.5px]" style={{ color: "var(--sage)" }}>{lastItem && lastItem.type ? "Kamu sudah lihat ini sebelumnya" : "Rekomendasi langkah pertamamu"}</div>
            <button onClick={() => onNav(cont.type === "rekomendasi" ? layer2type : cont.type, cont)} className="btn btn-leaf mt-3" style={{ fontSize: 13.5 }}>Lanjut →</button>
          </div>
        </div>

        {/* Section 3 — next steps (max 3) */}
        <div className="mt-6">
          <div className="font-display" style={{ fontSize: 18, fontWeight: 500, color: "var(--forest)" }}>🔜 Langkah berikutnya untukmu</div>
          <p className="mt-1 text-sm" style={{ color: "var(--sage)" }}>Pilih satu yang paling kamu butuhkan sekarang:</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {order.map((k) => {
              const c = all[k];
              return (
                <button key={k} onClick={() => onNav(c.type)} className="text-left p-3.5" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 14 }}>
                  <c.icon size={20} color="var(--leaf)" strokeWidth={1.7} />
                  <div className="font-display mt-2" style={{ fontSize: 14, fontWeight: 500, color: "var(--forest)", lineHeight: 1.2 }}>{c.title}</div>
                  <div className="mt-1 text-[11.5px]" style={{ color: "var(--sage)", lineHeight: 1.35 }}>{c.cap}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* divider + opt-in to full */}
        <div className="mt-9 pt-6 text-center" style={{ borderTop: "1px solid var(--mist)" }}>
          <div className="text-[13px]" style={{ color: "var(--sage)" }}>Mau eksplor lebih banyak konten?</div>
          <button onClick={onExploreAll} className="mt-2 text-[13px]" style={{ color: "var(--leaf)", fontWeight: 600 }}>Buka semua konten Srijau →</button>
        </div>
      </div>
    </div>
  );
}

// ----- Layer 4 header disclosure toggle -------------------------------------
function DisclosureToggle({ onFocus }) {
  const { Eye, ChevronDown } = LucideReact;
  const [open, setOpen] = useState(false);
  return (
    <div className="px-5 pt-3 flex justify-end" style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)} className="flex items-center gap-1.5" style={{ background: "var(--cream)", border: "0.5px solid var(--mist)", borderRadius: 999, padding: "6px 12px", fontSize: 12, color: "var(--ink)" }}>
        <Eye size={13} /> Tampilan: Lengkap <ChevronDown size={13} />
      </button>
      {open && (
        <div className="anim-fade-up" style={{ position: "absolute", right: 20, top: 44, zIndex: 30, background: "var(--ivory)", border: "1px solid var(--mist)", borderRadius: 14, boxShadow: "var(--shadow-soft)", padding: 8, width: 220 }}>
          <div className="text-[11px] uppercase tracking-wider px-2 pt-1 pb-2" style={{ color: "var(--sage)", fontWeight: 700 }}>Tampilan Beranda</div>
          <button onClick={() => { setOpen(false); onFocus(); }} className="w-full text-left px-2 py-2 text-sm rounded-lg" style={{ color: "var(--ink)" }}>Fokus (3 section anchor)</button>
          <div className="w-full text-left px-2 py-2 text-sm rounded-lg flex items-center justify-between" style={{ color: "var(--forest)", fontWeight: 600, background: "var(--paper)" }}>Lengkap (semua konten) <span>✓</span></div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ResultRevealScreen, SingleNextStepScreen, QuietBeranda, DisclosureToggle, StatusStrip, fieldToSlug, goalToLayer2, bidangNameOf, recJob, recCourse, recMentor });
