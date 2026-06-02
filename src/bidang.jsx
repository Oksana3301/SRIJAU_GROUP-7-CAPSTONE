// bidang.jsx — Green-field explainer pages (/bidang/[slug]) + the reusable
// "Belajar bidang hijau" card row used on the Beranda and the Homepage Router.

// ----- Small icon resolver tolerant of missing lucide glyphs ----------------
function BidangIcon({ name, size = 24, color = "var(--leaf)", strokeWidth = 1.7 }) {
  const Cmp = (window.LucideReact && window.LucideReact[name]) || window.LucideReact.Sprout;
  return <Cmp size={size} color={color} strokeWidth={strokeWidth} />;
}

// ----- Horizontal card row: "Belajar bidang hijau" --------------------------
// Used inside the phone (Beranda) and anywhere a compact field picker is wanted.
function BelajarBidang({ onOpenBidang, title = "Belajar bidang hijau",
                         subtitle = "Pahami dulu bidangnya sebelum memilih jalur." }) {
  const BIDANG = window.BIDANG || [];
  return (
    <section className="pt-9">
      <div className="px-5 mb-1 flex items-baseline justify-between">
        <h2 className="font-display" style={{ fontSize: 24, color: "var(--forest)", letterSpacing: "-.01em" }}>{title}</h2>
        <span className="text-xs flex items-center gap-1" style={{ color: "var(--sage)" }}>Geser →</span>
      </div>
      <p className="px-5 text-[13px] mb-3" style={{ color: "var(--sage)", lineHeight: 1.4 }}>{subtitle}</p>
      <div className="snap-x px-5">
        {BIDANG.map((b, i) => (
          <button
            key={b.slug}
            onClick={() => onOpenBidang(b.slug)}
            className="card text-left p-4 anim-fade-up flex flex-col"
            style={{ width: 168, animationDelay: `${i * 50}ms` }}
          >
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(46,105,81,.10)", display: "grid", placeItems: "center" }}>
              <BidangIcon name={b.icon} size={22} />
            </div>
            <div className="font-display mt-3" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.2 }}>{b.name}</div>
            <div className="mt-1 text-[12px]" style={{ color: "var(--ink)", lineHeight: 1.4 }}>{b.intro.split(".")[0]}.</div>
            <div className="mt-2.5 flex items-center gap-1 text-[12.5px]" style={{ color: "var(--leaf)", fontWeight: 600 }}>
              Pelajari →
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

// ----- Testimonial card with reading time + expandable full story ----------
function BidangStoryCard({ s, initials }) {
  const { Clock } = LucideReact;
  const [open, setOpen] = useState(false);
  const full = s.full || `Saya ${s.name.replace("Bu ", "")} dari ${s.city}. ${s.line} Awalnya saya ragu apakah bisa masuk bidang ini tanpa latar belakang khusus, tapi ternyata yang paling menentukan adalah kemauan belajar dan satu langkah pertama yang nyata. Sekarang saya menjalani peran yang dulu terasa jauh — dan kalau saya bisa, kamu juga bisa.`;
  return (
    <div className="card p-4" style={{ width: 230 }}>
      <div className="flex items-center gap-2.5">
        <div style={{ width: 40, height: 40, borderRadius: 999, background: "var(--gradient-srijau)", display: "grid", placeItems: "center", flexShrink: 0 }}>
          <span className="serif-accent" style={{ color: "var(--ivory)", fontSize: 17 }}>{initials(s.name)}</span>
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="font-display" style={{ fontSize: 15, color: "var(--forest)", lineHeight: 1.1 }}>{s.name}</div>
          <div className="text-[12px]" style={{ color: "var(--sage)" }}>{s.city}</div>
          <div className="text-[11px] flex items-center gap-1 mt-0.5" style={{ color: "var(--sage)" }}><Clock size={11} /> 1 menit baca</div>
        </div>
      </div>
      <p className="serif-accent mt-2.5" style={{ fontSize: 15, color: "var(--srijau-wine)", lineHeight: 1.4 }}>“{s.line}”</p>
      {open && <p className="mt-2 text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.55 }}>{full}</p>}
      <button onClick={() => setOpen(o => !o)} className="mt-2.5 text-[12.5px]" style={{ color: "var(--leaf)", fontWeight: 600 }}>
        {open ? "Tutup ←" : "Baca cerita lengkap →"}
      </button>
    </div>
  );
}

// ----- Full detail page -----------------------------------------------------
function BidangScreen({ bidang, onClose, onHome, onPrimary, hasPathway = false, onOpenArticle, onOpenExpert }) {
  const { Check, ArrowRight, MapPin } = LucideReact;
  if (!bidang) return null;
  const initials = (n) => n.replace("Bu ", "").trim().slice(0, 2);

  const SectionTitle = ({ children }) => (
    <h3 className="font-display" style={{ fontSize: 20, color: "var(--forest)", letterSpacing: "-.01em", lineHeight: 1.2 }}>{children}</h3>
  );

  return (
    <div className="scroll-area pb-28" style={{ height: "100%", background: "var(--cream)" }}>
      <Header title={bidang.name} onBack={onClose} onHome={onHome} />

      {/* (a) Header */}
      <section className="px-5 pt-4">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700, letterSpacing: ".16em" }}>
          Bidang Hijau
        </div>
        <h1 className="font-display mt-2" style={{ fontSize: 27, color: "var(--forest)", lineHeight: 1.18, letterSpacing: "-.01em", textWrap: "balance" }}>
          {bidang.headline}
        </h1>
        <div className="mt-2 text-[12px] flex items-center gap-2" style={{ color: "var(--sage)" }}>
          <span>⏱ {({surya:7,"green-finance":6,esg:5,fashion:5,sampah:6,konservasi:7})[bidang.slug] || 6} menit baca</span>
          <span>·</span><span>📅 Diperbarui Mei 2026</span>
        </div>
        <p className="mt-3 text-sm" style={{ color: "var(--ink)", lineHeight: 1.55 }}>{bidang.intro}</p>
      </section>

      {/* (b) Sederhananya begini */}
      <section className="px-5 pt-7">
        <SectionTitle>Sederhananya begini…</SectionTitle>
        <div className="card p-4 mt-3" style={{ background: "var(--ivory)" }}>
          <p className="text-sm" style={{ color: "var(--ink)", lineHeight: 1.6 }}>{bidang.simple}</p>
        </div>
      </section>

      {/* (c) Kenapa bidang ini penting */}
      <section className="px-5 pt-7">
        <SectionTitle>Kenapa bidang ini penting?</SectionTitle>
        <div className="card p-4 mt-3" style={{ background: "var(--paper)", borderColor: "rgba(46,105,81,.25)" }}>
          <p className="serif-accent" style={{ fontSize: 18, color: "var(--srijau-wine)", lineHeight: 1.4, textWrap: "pretty" }}>
            {bidang.why}
          </p>
        </div>
      </section>

      {/* (d) Pekerjaan yang ada saat ini */}
      <section className="px-5 pt-7">
        <SectionTitle>Pekerjaan yang ada saat ini</SectionTitle>
        <div className="flex flex-col gap-2.5 mt-3">
          {bidang.jobs.map((j, i) => (
            <div key={i} className="card p-4">
              <div className="font-display" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.2 }}>{j.role}</div>
              <div className="mt-1 text-sm" style={{ color: "var(--clay)", fontWeight: 600 }}>{j.salary}</div>
              <div className="mt-1.5 text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>
                <span style={{ color: "var(--sage)" }}>Cocok untuk:</span> {j.bg}
              </div>
            </div>
          ))}
        </div>
        {bidang.mature40 && (
          <div className="mt-3 p-4" style={{ background: "rgba(200,155,92,.12)", border: "1px solid rgba(200,155,92,.4)", borderRadius: 16 }}>
            <div className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "#6b4a1e", fontWeight: 700 }}>Untuk usia matang (40+)</div>
            <p className="text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>{bidang.mature40}</p>
          </div>
        )}
      </section>

      {/* (e) Cerita perempuan di bidang ini */}
      <section className="px-5 pt-7">
        <SectionTitle>Cerita perempuan di bidang ini</SectionTitle>
        <div className="snap-x mt-3" style={{ marginLeft: -20, marginRight: -20, paddingLeft: 20, paddingRight: 20 }}>
          {bidang.stories.map((s, i) => <BidangStoryCard key={i} s={s} initials={initials} />)}
        </div>
        <p className="mt-3 text-[11px]" style={{ color: "var(--sage)", lineHeight: 1.4, fontStyle: "italic" }}>
          Cerita ilustratif dari riset persona — beta. Akan diganti cerita user nyata setelah pilot.
        </p>
      </section>

      {/* (f) Mulai dari mana */}
      <section className="px-5 pt-7">
        <SectionTitle>Mulai dari mana?</SectionTitle>
        <div className="flex flex-col gap-2.5 mt-3">
          {bidang.steps.map((s, i) => (
            <div key={i} className="flex items-start gap-3">
              <div style={{ width: 30, height: 30, borderRadius: 999, background: "var(--forest)", color: "var(--cream)", display: "grid", placeItems: "center", flexShrink: 0, fontWeight: 700, fontSize: 14 }}>
                {i + 1}
              </div>
              <div className="card p-3.5 flex-1">
                <div className="font-display" style={{ fontSize: 15, color: "var(--forest)" }}>Langkah {i + 1}: {s.title}</div>
                <div className="mt-1 text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.45 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* (f+) Insight & Artikel (v9 Fix C) */}
      {onOpenArticle && (() => {
        const arts = (window.ARTICLES || []).filter(a => a.bidang === bidang.slug);
        if (arts.length === 0) return null;
        return (
          <section className="pt-8">
            <div className="px-5">
              <SectionTitle>Pelajari lebih dalam</SectionTitle>
              <p className="mt-1.5 text-sm" style={{ color: "var(--sage)", lineHeight: 1.45 }}>Artikel pendek untuk memahami bidang ini sebelum kamu masuk.</p>
            </div>
            <div className="px-5 mt-3">
              <ArticleRow articles={arts} onOpen={onOpenArticle} cardWidth={236} />
            </div>
          </section>
        );
      })()}

      {/* (f++) Konten Expert Share (v10) */}
      {onOpenExpert && <ExpertShareBidangSection slug={bidang.slug} onOpen={onOpenExpert} />}

      {/* (g) CTA akhir — single .btn-gold */}
      <section className="px-5 pt-8">
        <GoldButton full onClick={onPrimary}>
          {hasPathway ? "Lihat peluang di bidang ini" : "Pilih bidang ini sebagai Jalur Karierku"}
          <ArrowRight size={17} strokeWidth={2.4} />
        </GoldButton>
      </section>
    </div>
  );
}

// ----- Komunitas (mock) -----------------------------------------------------
function KomunitasScreen({ onClose, onHome, onStartDiagnostic }) {
  const { Users, MessageCircle, Heart, ArrowRight } = LucideReact;
  const threads = [
    { author: "Rina, 36", city: "Palembang", topic: "Kembali kerja setelah jeda 4 tahun — mulai dari mana?", replies: 12, tag: "Ibu kembali bekerja" },
    { author: "Sari, 31", city: "Jakarta", topic: "Pengalaman ambil sertifikasi ESG sambil tetap kerja", replies: 9, tag: "ESG" },
    { author: "Bu Yanti, 44", city: "Yogyakarta", topic: "Transisi karier di usia 40+ — yuk saling dukung", replies: 21, tag: "Usia matang" },
    { author: "Dewi, 23", city: "Bandung", topic: "Fresh grad cari kerja hijau pertama, butuh tips", replies: 7, tag: "Pemula" },
  ];
  return (
    <div className="scroll-area pb-28" style={{ height: "100%", background: "var(--cream)" }}>
      <Header title="Komunitas" onBack={onClose} onHome={onHome} />
      <section className="px-5 pt-4">
        <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--leaf)", fontWeight: 700, letterSpacing: ".16em" }}>Ruang perempuan transisi hijau</div>
        <h1 className="font-display mt-2" style={{ fontSize: 25, color: "var(--forest)", lineHeight: 1.18, letterSpacing: "-.01em", textWrap: "balance" }}>
          Kamu tidak sendiri di jalan ini.
        </h1>
        <p className="mt-2.5 text-sm" style={{ color: "var(--ink)", lineHeight: 1.55 }}>
          Bertemu perempuan lain yang sedang transisi ke green career. Tanya, berbagi, dan saling dukung.
        </p>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1.5 text-sm" style={{ color: "var(--clay)", fontWeight: 600 }}>
            <Users size={15} /> 2.140 anggota
          </div>
          <div className="flex items-center gap-1.5 text-sm" style={{ color: "var(--clay)", fontWeight: 600 }}>
            <MessageCircle size={15} /> 87 diskusi minggu ini
          </div>
        </div>
      </section>

      <section className="px-5 pt-6 flex flex-col gap-2.5">
        {threads.map((th, i) => (
          <div key={i} className="card p-4">
            <span className="pill pill-leaf" style={{ fontSize: 10 }}>{th.tag}</span>
            <div className="font-display mt-2" style={{ fontSize: 16, color: "var(--forest)", lineHeight: 1.25 }}>{th.topic}</div>
            <div className="mt-2 flex items-center justify-between text-[12.5px]" style={{ color: "var(--sage)" }}>
              <span>{th.author} · {th.city}</span>
              <span className="flex items-center gap-1"><MessageCircle size={12} /> {th.replies}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="px-5 pt-6">
        <div className="card p-4" style={{ background: "rgba(200,155,92,.10)", borderColor: "rgba(200,155,92,.4)" }}>
          <p className="text-[13px]" style={{ color: "var(--ink)", lineHeight: 1.5 }}>
            Ini versi awal komunitas. Fitur lengkap — grup bidang, mentor, dan event — terbuka di tier Akselerasi ke atas.
          </p>
          <button onClick={onStartDiagnostic} className="text-sm mt-3" style={{ color: "var(--srijau-wine)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
            Belum punya Jalur Karierku? Cek 90 detik <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { BidangScreen, BelajarBidang, BidangIcon, KomunitasScreen });
