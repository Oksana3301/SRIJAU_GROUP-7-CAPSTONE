// data.jsx — mock data for Srijau prototype.
// Exposes everything to window for cross-file Babel scope.

const STORIES = [
  {
    id: "dewi",
    name: "Dewi",
    age: 23,
    city: "Bandung",
    role: "Mahasiswi → Koordinator Proyek Surya",
    hook: "Aku kira karier hijau hanya untuk laki-laki. Ternyata salah.",
    match: 87,
    bg: "linear-gradient(135deg, #D8A33A 0%, #C26A45 60%, #16402E 100%)",
    icon: "Sun",
    body: [
      "Tahun terakhir kuliah ilmu lingkungan, aku panik. Semua teman bicara soal startup atau bank — aku tidak punya rencana.",
      "Suatu malam aku ikut webinar gratis tentang energi surya. Pembicaranya perempuan, umurnya tidak jauh dariku. Dia bilang industri ini butuh ribuan orang dalam lima tahun, dan setengahnya bisa dimulai dari S1 mana saja.",
      "Aku ambil kursus PV gratis enam minggu. Tiga bulan kemudian aku jadi koordinator lapangan untuk proyek 200 kWp di Bandung. Gaji pertama: Rp 9 juta.",
      "Yang aku mau bilang ke kamu: kamu tidak harus tahu segalanya. Kamu hanya harus tahu langkah pertama."
    ],
  },
  {
    id: "sari",
    name: "Sari",
    age: 31,
    city: "Jakarta",
    role: "Staf admin → Analis ESG",
    hook: "Tujuh tahun jadi admin. Sekarang aku menulis laporan ESG untuk perusahaan publik.",
    match: 81,
    bg: "linear-gradient(135deg, #2E6B4F 0%, #16402E 70%)",
    icon: "FileText",
    body: [
      "Aku tidak benci pekerjaan adminku. Tapi aku tahu aku mau lebih.",
      "Sertifikasi ESG Reporting yang aku ambil delapan minggu — dibayar beasiswa — adalah taruhan terbesarku. Sekarang aku pegang tiga klien.",
      "Pesanku: pengalaman administratifmu bukan beban. Itu modal."
    ],
  },
  {
    id: "rina",
    name: "Rina",
    age: 36,
    city: "Palembang",
    role: "Ibu kembali bekerja → Analis Data Green Finance",
    hook: "Empat tahun jeda karier. Pulih lewat kerja remote yang aku temukan di Srijau.",
    match: 78,
    bg: "linear-gradient(135deg, #C26A45 0%, #D8A33A 100%)",
    icon: "Leaf",
    body: [
      "Anakku dua, masih kecil. Aku tidak bisa ke kantor jam 9–6. Tapi aku tidak mau berhenti.",
      "Aku temukan peran Analis Data Green Finance — remote, fleksibel, ramah pemula. Sekarang aku kerja dari rumah, dan otakku hidup lagi."
    ],
  },
  {
    id: "lestari",
    name: "Lestari",
    age: 29,
    city: "Sumatra Selatan",
    role: "Eks-admin tambang → Teknisi O&M Surya",
    hook: "Tambang batu bara tutup. Aku kira selesai. Ternyata baru mulai.",
    match: 84,
    bg: "linear-gradient(135deg, #16402E 0%, #2E6B4F 60%, #D8A33A 100%)",
    icon: "Sun",
    body: [
      "Setelah PHK, aku ikut program transisi adil di daerahku. Kursus surya gratis tiga bulan.",
      "Sekarang aku rawat panel di ladang surya 5 MW dekat rumah. Gaji lebih baik dari tambang. Dan paru-paruku bersih."
    ],
  },
  {
    id: "maya",
    name: "Maya",
    age: 28,
    city: "Yogyakarta",
    role: "Pengrajin sabun → Pengusaha hijau berdana",
    hook: "Aku punya produk yang bagus. Yang aku tidak punya: akses ke modal dan B2B buyer.",
    match: 82,
    bg: "linear-gradient(135deg, #C26A45 0%, #2E6B4F 70%, #16402E 100%)",
    icon: "Leaf",
    body: [
      "Sabun ramah lingkunganku laris di pasar lokal, tapi aku terjebak di skala kecil. Modal kerja terbatas. Aku tidak tahu ke mana mencari grant atau pembeli korporat.",
      "Lewat Srijau, aku ikut kursus Green Entrepreneurship 4 minggu — fleksibel, online — dan dipasangkan dengan mentor pendanaan.",
      "Tiga bulan kemudian: hibah BAPPENAS Rp 50 juta, kontrak supply ke dua hotel butik, dan tim kecilku tumbuh dari satu jadi empat orang.",
      "Karier hijau bukan hanya 'cari kerja'. Bagi sebagian dari kita, itu berarti membangun perusahaan kita sendiri."
    ],
  },
  {
    id: "yanti",
    name: "Bu Yanti",
    age: 44,
    city: "Yogyakarta",
    role: "Guru honorer → Konsultan keberlanjutan UMKM",
    hook: "Umur 44, saya pikir sudah terlambat. Ternyata pengalaman matang justru jadi aset.",
    match: 79,
    bg: "linear-gradient(135deg, #2E6951 0%, #6B4F4A 55%, #C89B5C 100%)",
    icon: "Leaf",
    body: [
      "Dua puluh tahun saya jadi guru honorer. Gajinya kecil, tapi saya tahu cara mendampingi orang belajar dan menata sesuatu dari nol.",
      "Lewat Srijau saya ambil kursus keberlanjutan untuk UMKM. Pengalaman mengajar dan mengatur kelas itu ternyata modal — sekarang saya bantu usaha kecil menata praktik ramah lingkungan.",
      "Pesan saya untuk perempuan 40+: pengalaman matangmu bukan beban. Justru itu yang dicari."
    ],
  },
];

const DIAGNOSTIC = [
  {
    q: "Tahap hidupmu saat ini?",
    helper: "Ini hanya untuk menyesuaikan jalurmu — bukan menilai.",
    key: "stage",
    options: ["Pelajar / SMK", "Mahasiswa / fresh grad", "Sudah bekerja", "Kembali bekerja", "Wirausaha"],
  },
  {
    q: "Bidang hijau apa yang menarik untukmu?",
    helper: "Pilih satu yang paling membuatmu penasaran.",
    key: "field",
    options: ["Energi surya", "Sampah & sirkular", "Agritek", "Green finance", "Fashion lestari", "Konservasi", "ESG / kebijakan"],
  },
  {
    q: "Pendidikan terakhirmu?",
    key: "education",
    options: ["SMA / SMK", "D3", "S1", "S2+"],
  },
  {
    q: "Apa yang kamu butuhkan dari pekerjaan / pelatihan?",
    helper: "Pilih sebanyak yang kamu mau — kami akan filter sesuai realitasmu.",
    key: "needs",
    multi: true,
    options: ["Remote", "Jam fleksibel", "Pelatihan didanai", "Dekat lokasiku"],
  },
  {
    q: "Tujuan utamamu sekarang?",
    key: "goal",
    options: ["Cari pekerjaan", "Ambil kursus", "Sertifikasi", "Buka usaha hijau", "Volunteer / kontribusi"],
  },
  {
    q: "Berapa jam per minggu yang bisa kamu sisihkan?",
    key: "time",
    options: ["< 5 jam", "5 – 10 jam", "> 10 jam"],
  },
  {
    q: "Seberapa yakin kamu soal karier hijau?",
    helper: "Jawaban jujur — kami sesuaikan nada, bukan akses.",
    key: "confidence",
    options: ["Baru mulai eksplor", "Cukup yakin", "Sangat yakin"],
  },
];

// Pathways with simple rule-based matching.
const PATHWAYS = {
  surya_student: {
    title: "Koordinator Proyek Surya",
    match: 87,
    badges: ["Hiring now", "Entry-friendly", "Bandung"],
    have: ["Latar ilmu lingkungan / sains", "Komunikasi & koordinasi"],
    need: [
      { label: "Kursus Solar PV (6 minggu)", funded: true, note: "2 opsi didanai" },
      { label: "Magang lapangan 1 proyek", funded: false },
    ],
    nextStep: { kind: "course", id: "pv6" },
    proof: "214 perempuan memulai jalur ini.",
    accent: "var(--gold)",
  },
  esg_working: {
    title: "Analis ESG / Keberlanjutan",
    match: 81,
    badges: ["Hiring now", "Hybrid OK", "Jakarta"],
    have: ["Pengalaman administratif / pelaporan", "Detail & kerapian dokumen"],
    need: [
      { label: "Sertifikasi ESG Reporting (8 minggu)", funded: true, note: "Beasiswa tersedia" },
    ],
    nextStep: { kind: "course", id: "esg8" },
    proof: "182 perempuan dengan latar admin pindah ke jalur ini.",
    accent: "var(--gold)",
  },
  gf_remote: {
    title: "Analis Data Green Finance (Remote)",
    match: 78,
    badges: ["Remote", "Fleksibel", "Ramah pemula"],
    have: ["Disiplin kerja mandiri", "Kemampuan analisis dasar"],
    need: [
      { label: "Mini-course Green Finance (4 minggu)", funded: false },
      { label: "1 sertifikasi data dasar", funded: true, note: "Didanai" },
    ],
    nextStep: { kind: "job", id: "gf_remote" },
    proof: "96 ibu kembali bekerja lewat jalur ini.",
    accent: "var(--gold)",
  },
  om_transition: {
    title: "Teknisi O&M Surya",
    match: 84,
    badges: ["Transisi adil", "Hiring now", "Lokal"],
    have: ["Pengalaman lapangan / operasional", "Disiplin K3"],
    need: [
      { label: "Kursus O&M Surya (3 bulan)", funded: true, note: "Program transisi adil" },
    ],
    nextStep: { kind: "course", id: "om3" },
    proof: "63 pekerja eks-tambang pindah lewat jalur ini.",
    accent: "var(--gold)",
  },
  default: {
    title: "Spesialis Keberlanjutan Junior",
    match: 75,
    badges: ["Hiring now", "Multi-sektor"],
    have: ["Minat & komitmen pada isu lingkungan"],
    need: [
      { label: "Foundations of Sustainability (4 minggu)", funded: true, note: "1 opsi didanai" },
    ],
    nextStep: { kind: "course", id: "sus4" },
    proof: "412 perempuan memulai dari jalur ini.",
    accent: "var(--gold)",
  },
  wirausaha_builder: {
    title: "Pengusaha Hijau Berdana",
    match: 82,
    badges: ["Hibah tersedia", "Mentor pendanaan", "Online"],
    have: ["Produk/bisnis yang sudah berjalan", "Jaringan pasar lokal"],
    need: [
      { label: "Kursus Green Entrepreneurship (4 minggu)", funded: false, note: "Online, fleksibel" },
      { label: "Pendampingan pendanaan & grant mapping", funded: true, note: "Sesi mentor 1-on-1" },
      { label: "Sertifikasi produk ramah lingkungan", funded: true, note: "Subsidi mitra" },
    ],
    nextStep: { kind: "course", id: "ge4" },
    proof: "87 wirausaha perempuan mendapat hibah/investasi lewat jalur ini.",
    accent: "var(--gold)",
  },
};

function pickPathway(answers) {
  const { stage, field, goal } = answers || {};
  // Wirausaha intent wins — works for any field
  if (goal === "Buka usaha hijau" || stage === "Wirausaha") return PATHWAYS.wirausaha_builder;
  if (field === "Energi surya" && stage === "Mahasiswa / fresh grad") return PATHWAYS.surya_student;
  if (field === "ESG / kebijakan" && stage === "Sudah bekerja") return PATHWAYS.esg_working;
  if (field === "Green finance" && stage === "Kembali bekerja") return PATHWAYS.gf_remote;
  if (field === "Energi surya" && stage === "Kembali bekerja") return PATHWAYS.om_transition;
  if (field === "Energi surya") return PATHWAYS.surya_student;
  if (field === "ESG / kebijakan") return PATHWAYS.esg_working;
  if (field === "Green finance") return PATHWAYS.gf_remote;
  return PATHWAYS.default;
}

// Each job carries trust signals (verified | listing | stale source, posted/updated
// dates, source channel) plus structured filter facets (workType, commitment,
// level, mature40). Mock mix ≈ 60% verified mitra · 30% listing mitra · 10% stale.
const JOBS = [
  { id: "j1", title: "Koordinator Proyek Surya", org: "SuryaNusantara", city: "Bandung",
    workType: "Hybrid", commitment: "Penuh waktu", level: "Pemula", mature40: false,
    verified: "mitra", posted: "5 hari lalu", updated: "Kemarin", source: "Srijau partner program",
    tags: ["Pemula", "Didanai"], match: 87 },
  { id: "gf_remote", title: "Analis Data ESG (Remote)", org: "HijauData", city: "Remote",
    workType: "Remote", commitment: "Penuh waktu", level: "Pemula", mature40: false,
    verified: "mitra", posted: "3 hari lalu", updated: "2 hari lalu", source: "Srijau partner program",
    tags: ["Remote", "Fleksibel", "Pemula"], match: 80 },
  { id: "j3", title: "Asisten Pengelolaan Sampah", org: "KotaBersih", city: "Surabaya",
    workType: "On-site", commitment: "Kontrak", level: "Pemula", mature40: false,
    verified: "listing", posted: "1 minggu lalu", updated: "4 hari lalu", source: "JobBoard Mitra",
    tags: ["Pemula"], match: 72 },
  { id: "j4", title: "Spesialis Green Finance (Paruh waktu)", org: "BankLestari", city: "Jakarta / Remote",
    workType: "Hybrid", commitment: "Paruh waktu", level: "Menengah", mature40: true,
    verified: "mitra", posted: "4 hari lalu", updated: "Kemarin", source: "Srijau partner program",
    tags: ["Remote", "Fleksibel"], match: 78 },
  { id: "j5", title: "Teknisi O&M Surya", org: "Sumsel Energi", city: "Palembang",
    workType: "On-site", commitment: "Penuh waktu", level: "Pemula", mature40: false,
    verified: "listing", posted: "5 minggu lalu", stale: true, source: "JobBoard Mitra",
    tags: ["Pemula", "Lokasi"], match: 84 },
  { id: "j6", title: "Konsultan Keberlanjutan UMKM", org: "Yayasan Lestari", city: "Yogyakarta / Remote",
    workType: "Remote", commitment: "Freelance", level: "Menengah", mature40: true,
    verified: "mitra", posted: "2 hari lalu", updated: "Hari ini", source: "Aplikasi langsung",
    tags: ["Remote", "Fleksibel"], match: 75 },
  { id: "j7", title: "Manajer Program ESG Senior", org: "PT Hijau Sentosa", city: "Jakarta",
    workType: "On-site", commitment: "Penuh waktu", level: "Senior", mature40: true,
    verified: "mitra", posted: "1 minggu lalu", updated: "3 hari lalu", source: "Srijau partner program",
    tags: ["Pengalaman matang"], match: 70 },
];

const COURSES = [
  { id: "pv6",  title: "Dasar Solar PV",          weeks: "6 minggu", price: "GRATIS (didanai)",     tags: ["Didanai", "Pemula"] },
  { id: "esg8", title: "Sertifikasi ESG Reporting", weeks: "8 minggu", price: "Beasiswa tersedia",   tags: ["Didanai"] },
  { id: "sus4", title: "Foundations of Sustainability", weeks: "4 minggu", price: "GRATIS",          tags: ["Didanai", "Remote"] },
  { id: "ge4",  title: "Green Entrepreneurship",  weeks: "4 minggu", price: "Rp 0 — online",        tags: ["Fleksibel", "Remote"] },
  { id: "om3",  title: "O&M Surya — Transisi Adil", weeks: "3 bulan", price: "GRATIS (transisi)",   tags: ["Didanai", "Lokasi"] },
];

const FILTERS = ["Remote", "Fleksibel", "Pemula", "Didanai", "Lokasi"];

const FUNNEL = [
  { stage: "Visited",         value: 10000, key: "awareness" },
  { stage: "Engaged",         value: 4200,  key: "engagement" },
  { stage: "Diagnostic",      value: 2600,  key: "consideration" },
  { stage: "Saved",           value: 1900,  key: "activation" },
  { stage: "Action",          value: 760,   key: "action" },
  { stage: "Verified outcome",value: 168,   key: "outcome" },
  { stage: "Referred",        value: 21,    key: "advocacy" },
];

// ---- Profile (mock account) ----
const PROFILE_DEFAULT = {
  name: "Sri Dewi",
  email: "xyz@email.com",
  phone: "+62 8**-****-****",
  city: "Bandung",
  stage: "Mahasiswa / fresh grad",
  fields: ["Energi surya", "ESG / kebijakan"],
  joined: "Maret 2026",
  tierId: "gratis",
  renewsOn: null,
};

// ---- Subscription tiers — FEATURE model (monthly) ----
// What's paid for is acceleration + people + an outcome guarantee, never the
// pathway itself (Free always keeps the diagnostic + Jalur Karierku).
// `annualPerMonth` is the discounted monthly rate when billed annually.
// `caps` is the cumulative capability set used to gate features & paywalls.
const TIERS = [
  {
    id: "gratis",
    name: "Gratis",
    en: "Free",
    tagline: "Jelajah",
    enTagline: "Explore",
    tag: "Gratis selamanya",
    enTag: "Free forever",
    priceLabel: "Rp 0",
    enPriceLabel: "Rp 0",
    pricePerMonth: 0,
    annualPerMonth: 0,
    months: 0,
    accent: "var(--leaf)",
    blurb: "Kamu tahu apa yang harus dilakukan.",
    enBlurb: "You know what to do.",
    perks: [
      { id: "Cerita & konten lengkap", en: "Full stories & content" },
      { id: "Diagnostik 90 detik + Jalur Karierku", en: "90-second diagnostic + Jalur Karierku" },
      { id: "Telusur lowongan & kursus (filter dasar)", en: "Browse jobs & courses (basic filters)" },
      { id: "1 outcome check-in", en: "1 outcome check-in" },
    ],
    caps: ["content", "diagnostic", "pathway", "listings", "checkin"],
  },
  {
    id: "pemula",
    name: "Pemula",
    en: "Starter",
    tagline: "Mulai bergerak",
    enTagline: "Start moving",
    tag: "Rp 29rb/bln",
    enTag: "Rp 29k/mo",
    priceLabel: "Rp 29.000",
    enPriceLabel: "Rp 29,000",
    pricePerMonth: 29000,
    annualPerMonth: 23000,
    months: 1,
    accent: "var(--srijau-forest)",
    blurb: "Kamu mulai bergerak.",
    enBlurb: "You start moving.",
    perks: [
      { id: "Semua di Gratis", en: "Everything in Free" },
      { id: "3 jalur alternatif + benchmark gaji", en: "3 alternate paths + salary benchmark" },
      { id: "Review CV oleh Asisten AI (1×/bln)", en: "AI CV review (1×/mo)" },
      { id: "Grup mentor 60 mnt (1×/bln) + sertifikat", en: "Group mentor 60 min (1×/mo) + certificate" },
      { id: "Validasi outcome resmi", en: "Official outcome validation" },
    ],
    caps: ["content", "diagnostic", "pathway", "listings", "checkin",
           "alt_paths", "salary", "filters_full", "cv_review", "group_mentor", "cert", "verify"],
  },
  {
    id: "akselerasi",
    name: "Akselerasi",
    en: "Accelerate",
    tagline: "Momentum penuh",
    enTagline: "Full momentum",
    tag: "Rp 39rb/bln",
    enTag: "Rp 39k/mo",
    priceLabel: "Rp 39.000",
    enPriceLabel: "Rp 39,000",
    pricePerMonth: 39000,
    annualPerMonth: 31000,
    months: 1,
    popular: true,
    accent: "var(--gold)",
    blurb: "Kamu bergerak cepat dengan momentum.",
    enBlurb: "You move fast, with momentum.",
    perks: [
      { id: "Semua di Pemula", en: "Everything in Starter" },
      { id: "Matchmaking aktif — 5 match/minggu", en: "Active matchmaking — 5 matches/week" },
      { id: "Asisten Karier (chatbot) 24/7", en: "Career Assistant (chatbot) 24/7" },
      { id: "Pengingat WhatsApp + sinkron tenggat", en: "WhatsApp reminders + deadline sync" },
      { id: "Status “Siap Aplikasi” — prioritas employer", en: "“Application-Ready” status — employer priority" },
      { id: "2× review CV + 2× grup mentor / bln", en: "2× CV review + 2× group mentor / mo" },
    ],
    caps: ["content", "diagnostic", "pathway", "listings", "checkin",
           "alt_paths", "salary", "filters_full", "cv_review", "group_mentor", "cert", "verify",
           "active_match", "ai_assistant", "wa_sync", "deadline_track", "ready_status"],
  },
  {
    id: "profesional",
    name: "Profesional",
    en: "Pro",
    tagline: "Sampai kamu berdiri",
    enTagline: "Until you stand",
    tag: "Rp 49rb/bln",
    enTag: "Rp 49k/mo",
    priceLabel: "Rp 49.000",
    enPriceLabel: "Rp 49,000",
    pricePerMonth: 49000,
    annualPerMonth: 39000,
    months: 1,
    accent: "var(--srijau-wine)",
    blurb: "Kamu mendapatkan peran.",
    enBlurb: "You land the role.",
    perks: [
      { id: "Semua di Akselerasi", en: "Everything in Accelerate" },
      { id: "1-on-1 mentor 45 mnt / bln", en: "1-on-1 mentor 45 min / mo" },
      { id: "3 warm intro / bln ke employer partner", en: "3 warm intros / mo to partner employers" },
      { id: "Mock interview + review portofolio", en: "Mock interview + portfolio review" },
      { id: "Garansi Outcome 90 hari", en: "90-day Outcome Guarantee" },
      { id: "Alumni Circle (komunitas tertutup)", en: "Alumni Circle (private community)" },
    ],
    caps: ["content", "diagnostic", "pathway", "listings", "checkin",
           "alt_paths", "salary", "filters_full", "cv_review", "group_mentor", "cert", "verify",
           "active_match", "ai_assistant", "wa_sync", "deadline_track", "ready_status",
           "mentor_1on1", "warm_intro", "mock_interview", "portfolio_review", "guarantee", "alumni"],
  },
];

function tierById(id) { return TIERS.find(t => t.id === id) || TIERS[0]; }
function tierIndex(id) { return TIERS.findIndex(t => t.id === id); }
function tierHasCap(id, cap) { return (tierById(id).caps || []).includes(cap); }
// Cheapest tier that unlocks a capability (for paywall "upgrade to X" copy).
function tierForCap(cap) { return TIERS.find(t => (t.caps || []).includes(cap)) || TIERS[TIERS.length - 1]; }

// 18-row capability matrix for the Tier Comparison screen.
// Each value: true | false | "string note".
const COMPARISON = [
  { f: "Cerita & konten lengkap", en: "Full stories & content", v: [true, true, true, true] },
  { f: "Diagnostik + Jalur Karierku", en: "Diagnostic + Jalur Karierku", v: [true, true, true, true] },
  { f: "Telusur lowongan & kursus", en: "Browse jobs & courses", v: ["filter dasar|basic", true, true, true] },
  { f: "3 jalur alternatif + benchmark gaji", en: "3 alternate paths + salary benchmark", v: [false, true, true, true] },
  { f: "Review CV oleh Asisten AI", en: "AI CV review", v: [false, "1×/bln|1×/mo", "2×/bln|2×/mo", "tanpa batas|unlimited"] },
  { f: "Grup mentor (60 mnt)", en: "Group mentor (60 min)", v: [false, "1×/bln|1×/mo", "2×/bln|2×/mo", "2×/bln|2×/mo"] },
  { f: "Sertifikat partisipasi", en: "Participation certificate", v: [false, true, true, true] },
  { f: "Matchmaking aktif (5/mgg)", en: "Active matchmaking (5/wk)", v: [false, false, true, true] },
  { f: "Asisten Karier 24/7", en: "Career Assistant 24/7", v: [false, false, true, true] },
  { f: "Pengingat WA + sinkron tenggat", en: "WA reminders + deadline sync", v: [false, false, true, true] },
  { f: "Status “Siap Aplikasi”", en: "“Application-Ready” status", v: [false, false, true, true] },
  { f: "1-on-1 mentor (45 mnt)", en: "1-on-1 mentor (45 min)", v: [false, false, false, "1×/bln|1×/mo"] },
  { f: "Warm intro ke employer partner", en: "Warm intros to partner employers", v: [false, false, false, "3/bln|3/mo"] },
  { f: "Mock interview + feedback", en: "Mock interview + feedback", v: [false, false, false, true] },
  { f: "Review portofolio", en: "Portfolio review", v: [false, false, false, true] },
  { f: "Garansi Outcome 90 hari", en: "90-day Outcome Guarantee", v: [false, false, false, true] },
  { f: "Alumni Circle", en: "Alumni Circle", v: [false, false, false, true] },
  { f: "Validasi outcome resmi (terverifikasi)", en: "Official verified outcome validation", v: [false, true, true, true] },
];

// Demo personas — each shows a different tier's journey end-to-end.
const PERSONAS = [
  { id: "dewi",    name: "Dewi",    tierId: "gratis",      pathwayKey: "surya_student",     progress: 1, city: "Bandung",          stage: "Mahasiswa / fresh grad" },
  { id: "sari",    name: "Sari",    tierId: "pemula",      pathwayKey: "esg_working",       progress: 2, city: "Jakarta",          stage: "Sudah bekerja" },
  { id: "lestari", name: "Lestari", tierId: "akselerasi",  pathwayKey: "om_transition",     progress: 2, city: "Sumatra Selatan",  stage: "Kembali bekerja" },
  { id: "rina",    name: "Rina",    tierId: "profesional", pathwayKey: "gf_remote",         progress: 3, city: "Palembang",        stage: "Kembali bekerja" },
];

// ---- i18n: EN dictionary ----
// Strings present here as keys (the Indonesian source) are translated when
// lang === 'en'. If a string isn't found, the ID source is used unchanged.
const STRINGS_EN = {
  // Tab bar
  "Beranda": "Home",
  "Peluang": "Opportunities",
  "Perjalananku": "My Journey",
  "Profil": "Profile",
  // Home hero
  "Karier hijau,": "Green careers,",
  "masa depanmu.": "your future.",
  "Untuk perempuan Indonesia yang ingin tumbuh bersama bumi. Temukan jalurmu — pekerjaan, pelatihan, atau bisnis hijau.":
    "For Indonesian women who want to grow with the earth. Find your path — a job, training, or a green business.",
  "Cek kesiapan kariermu — 90 detik": "Check your green-career readiness — 90 seconds",
  "Mulai cek karier — 90 detik": "Start your career check — 90 seconds",
  "Gratis · tanpa login · 7 pertanyaan": "Free · no login · 7 questions",
  "sudah dapat outcome terverifikasi": "already earned a verified outcome",
  "Cek karier — 90 detik": "Check career — 90s",
  "Tanpa login. 7 pertanyaan singkat.": "No login. 7 short questions.",
  "Pekerjaan hijau 2030": "Green jobs by 2030",
  "Outcome terverifikasi": "Verified outcomes",
  "Mitra": "Partners",
  "Kisah mereka": "Their stories",
  "4 perempuan, 4 jalur": "4 women, 4 paths",
  // Expert Share
  "Expert Share": "Expert Share",
  "Kata pakar": "Expert insight",
  "Pelajaran dari pemimpin hijau": "Lessons from green leaders",
  "Suara pemimpin perempuan di ekonomi hijau": "Voices of women leaders in the green economy",
  "Baca wawancara": "Read the interview",
  "Wawancara": "Interview",
  "pertanyaan": "questions",
  "Pelajaran untukmu": "Takeaways for you",
  "Terinspirasi? Temukan jalur hijaumu sendiri.": "Inspired? Find your own green path.",
  "Pakar lain": "Other experts",
  // Home — mission / features / pricing
  "Misi kami": "Our mission",
  "Indonesia butuh 1,8 juta pekerjaan hijau pada 2030.": "Indonesia needs 1.8 million green jobs by 2030.",
  "Perempuan sering jadi jawaban yang terlewat.": "Women are often the overlooked answer.",
  "Srijau menutup tiga jurang sekaligus — informasi, konversi, dan dukungan — agar lebih banyak perempuan benar-benar sampai ke pekerjaan hijau.": "Srijau closes three gaps at once — information, conversion, and support — so more women actually reach green jobs.",
  "Bagaimana Srijau bekerja": "How Srijau works",
  "Diagnostik 90 detik": "90-second diagnostic",
  "7 pertanyaan, satu jalur yang dipersonalisasi.": "7 questions, one personalized path.",
  "Yang kamu punya, yang kamu perlu, satu langkah.": "What you have, what you need, one step.",
  "Matchmaking transparan": "Transparent matchmaking",
  "Lowongan & kursus yang cocok — lengkap alasannya.": "Jobs & courses that fit — with the reasons.",
  "Mentor + Validasi": "Mentor + Validation",
  "Dampingan manusia dan outcome terverifikasi.": "Human support and verified outcomes.",
  "Geser": "Swipe",
  "Diagnostik & Jalur Karierku selalu gratis. Naik tingkat saat kamu siap.": "The diagnostic & Jalur Karierku are always free. Level up when you're ready.",
  "Paling dipilih": "Most chosen",
  "Dashboard hasil survei": "Survey results dashboard",
  "Untuk mitra & dampak": "For partners & impact",
  "Lihat funnel & outcome kami": "See our funnel & outcomes",
  // Story
  "Kisah": "Story",
  "Baca kisahnya": "Read her story",
  "Penasaran apakah karier hijau cocok untukmu?": "Curious if a green career fits you?",
  "Cek dalam 90 detik. Tujuh pertanyaan, satu jalur yang dipersonalisasi.": "Check in 90 seconds. Seven questions, one personalized path.",
  "Mulai cek karier": "Start career check",
  "Kisah lain": "Other stories",
  // Diagnostic
  "Pertanyaan": "Question",
  "dari": "of",
  "Lihat Jalur Karierku": "See your path",
  "Lanjut": "Continue",
  "Kembali": "Back",
  "Pilih untuk lanjut →": "Choose to continue →",
  // Jalur Karierku (proper noun — identical in EN)
  "Jalur Karierku": "Jalur Karierku",
  "match": "match",
  "Kamu sudah punya": "You already have",
  "Kamu perlu": "You'll need",
  "Didanai": "Funded",
  "Mulai langkah pertama": "Start the first step",
  "Simpan & ingatkan saya": "Save & remind me",
  "Kami menghormati pilihanmu. Tidak ada penilaian, tidak ada gerbang.": "We respect your choice. No judgment, no gates.",
  "Langkah pertama": "First step",
  // Login
  "Simpan Jalur Karierku": "Save your path",
  "Satu ketuk untuk menyimpan dan menerima pengingat lembut.": "One tap to save and get gentle reminders.",
  "Lanjut dengan WhatsApp": "Continue with WhatsApp",
  "Lanjut dengan Google": "Continue with Google",
  "Nanti saja": "Maybe later",
  "Akun hanya untuk menyimpan jalurmu.": "Account is only for saving your path.",
  "Tidak ada spam, tidak ada penilaian, data tidak dijual.": "No spam, no judgment, data never sold.",
  // Journey
  "Selamat datang kembali": "Welcome back",
  "Halo,": "Hello,",
  "Progress": "Progress",
  "langkah selesai": "steps complete",
  "Rencana langkahmu": "Your plan",
  "Selesai": "Done",
  "Langkah berikutnya": "Next step",
  "Langkah": "Step",
  "Mulai": "Start",
  "Bagaimana kabarmu sejauh ini?": "How are you doing so far?",
  "Sudah daftar kursus, mulai magang, atau diterima kerja? Centang yang sudah.":
    "Enrolled, started an internship, or got hired? Tap what applies.",
  "Daftar kursus": "Enrolled in a course",
  "Mulai magang": "Started internship",
  "Diterima kerja": "Got hired",
  "Belum, butuh bantuan": "Not yet — need help",
  "Telusuri lainnya": "Explore more",
  "Lowongan & kursus lain": "Other jobs & courses",
  "Sertifikasi & portofolio kecil": "Certification & a small portfolio",
  "3 lowongan dicocokkan": "3 matched job openings",
  "Kursus pertama": "First course",
  // Opps
  "Sesuai realitasmu": "Match your reality",
  "Hapus filter": "Clear filters",
  "Belum ada lowongan yang cocok dengan filtermu.": "No matching jobs for your filters yet.",
  "Belum ada kursus yang cocok dengan filtermu.": "No matching courses for your filters yet.",
  "Lowongan": "Jobs",
  "Kursus": "Courses",
  "Remote": "Remote",
  "Fleksibel": "Flexible",
  "Pemula": "Entry-level",
  "Lokasi": "Nearby",
  // Opp detail
  "Kenapa cocok untukmu": "Why this fits you",
  "Ramah pemula — tidak perlu pengalaman sebelumnya": "Beginner-friendly — no prior experience needed",
  "Pendanaan tersedia — biaya tidak jadi penghalang": "Funding available — cost isn't a blocker",
  "Hormati realitasmu — bisa dikerjakan jarak jauh / fleksibel": "Respects your reality — remote / flexible",
  "Selaras dengan jalur karier kamu": "Aligned with your saved path",
  "Daftar sekarang": "Enroll now",
  "Lamar sekarang": "Apply now",
  "Simpan untuk nanti": "Save for later",
  "214 perempuan mendaftar bulan ini": "214 women enrolled this month",
  "12 lamaran masuk minggu ini": "12 applications this week",
  // Impact
  "Dampak Srijau": "Srijau Impact",
  "Untuk mitra & juri": "For partners & judges",
  "Kami melaporkan": "We report",
  "hasil nyata": "real outcomes",
  ", bukan klik.": ", not clicks.",
  "Funnel konversi 30 hari terakhir. Setiap titik drop-off adalah hipotesis yang sedang kami uji.":
    "30-day conversion funnel. Every drop-off is a hypothesis we're testing.",
  "lanjut dari tahap sebelumnya": "continue from the previous stage",
  "North Star": "North Star",
  "perempuan": "women",
  "mendapat outcome hijau terverifikasi tahun ini — pekerjaan, sertifikasi, atau bisnis dimulai.":
    "achieved a verified green outcome this year — a job, certification, or business started.",
  "Tahap funnel yang sedang dites": "Funnel stages under test",
  "Fokus bulan ini: tingkatkan Activation → Action dari 40% ke 50% dengan nudge WhatsApp 5 hari.":
    "This month's focus: lift Activation → Action from 40% to 50% with a 5-day WhatsApp nudge.",
  "Analisis operasi": "Operations analysis",
  "Lihat aliran nilai 10 tahap": "See the 10-stage value stream",
  "Lead time · throughput · cycle time · bottleneck": "Lead time · throughput · cycle time · bottleneck",
  // Subscription / tiers
  "Yang berbayar bukan informasi — melainkan percepatan, manusia, dan jaminan outcome.":
    "What you pay for isn't information — it's acceleration, people, and an outcome guarantee.",
  "Bulanan": "Monthly",
  "Tahunan · hemat": "Annual · save",
  "Direkomendasikan": "Recommended",
  "bln": "mo",
  "Ditagih tahunan": "Billed annually",
  "Turun ke Gratis": "Downgrade to Free",
  "Kamu tetap punya akses penuh ke diagnostik dan Jalur Karierku.":
    "You still get full access to the diagnostic and Jalur Karierku.",
  "Bandingkan paket": "Compare plans",
  "Mulai gratis. Naik tingkat saat kamu siap.": "Start free. Level up when you're ready.",
  // Paywall
  "Apa yang terbuka": "What unlocks",
  "Harga": "Price",
  "Apa yang tetap gratis": "What stays free",
  "Tetap gratis dulu": "Stay free for now",
  "Naik tingkat": "Level up",
  "Mentor bisa mempercepat 4×. Mau coba bulan ini?": "A mentor can speed you up 4×. Want to try this month?",
  // Match detail
  "Mengapa kamu cocok?": "Why this fits you",
  "Rincian skor": "Score breakdown",
  "Simpan": "Save",
  "Lamar": "Apply",
  "Tanya Mentor": "Ask a Mentor",
  "Skor kecocokan": "Match score",
  "Matchmaking minggu ini": "This week's matches",
  "match baru minggu ini": "new matches this week",
  "Hasil & Validasi": "Results & Validation",
  "Minta verifikasi": "Request verification",
  "Terverifikasi": "Verified",
  "Dilaporkan sendiri": "Self-reported",
  "oleh": "by",
  "Sertifikat Outcome": "Outcome Certificate",
  "Status tier": "Plan status",
  "Aktifkan matchmaking aktif — 5 lowongan dipersonalisasi tiap minggu, langsung ke sini.":
    "Turn on active matchmaking — 5 personalized openings each week, delivered right here.",
  "Titik North Star": "The North Star point",
  "Kami lacak": "We track",
  "Berbayar": "Paid",
  "Outcome terverifikasimu layak dirayakan. Unduh sertifikat resmi Srijau.":
    "Your verified outcome deserves celebrating. Download your official Srijau certificate.",
  "Lihat sertifikat": "View certificate",
  "Bagikan cerita kamu": "Share your story",
  "Sertifikat Hasil": "Certificate of Outcome",
  "Diberikan kepada": "Awarded to",
  "atas tercapainya outcome": "for achieving the outcome",
  "Tim Outcome Srijau": "Srijau Outcome Team",
  // Assist suite
  "Asisten Karier": "Career Assistant",
  "online 24/7": "online 24/7",
  "Tulis pesan…": "Type a message…",
  "CV Builder + Review AI": "CV Builder + AI Review",
  "Unggah CV (PDF) — atau tulis di bawah": "Upload CV (PDF) — or write below",
  "Draf CV-mu": "Your CV draft",
  "Jalankan Review AI": "Run AI Review",
  "Menganalisis…": "Analyzing…",
  "Skor CV": "CV score",
  "3 perbaikan prioritas": "3 priority fixes",
  "Simpan & lanjut": "Save & continue",
  "Lewati": "Skip",
  "Ketuk untuk merekam jawabanmu": "Tap to record your answer",
  "Latihan selesai!": "Practice complete!",
  "Feedback praktisi (contoh):": "Practitioner feedback (sample):",
  "skor": "score",
  "Selesai": "Done",
  // Mentor
  "Mentor": "Mentor",
  "Pesan sesi mentor": "Book a mentor session",
  "Sesi 1-on-1 · 45 menit": "1-on-1 session · 45 min",
  "Sesi grup · 60 menit": "Group session · 60 min",
  "Pilih slot": "Pick a slot",
  "Konfirmasi": "Confirm",
  "Pilih slot dulu": "Pick a slot first",
  "Mentor industri perempuan, dicocokkan dengan jalurmu. 1-on-1, 45 menit.":
    "Women industry mentors, matched to your path. 1-on-1, 45 min.",
  "Bergabung ke sesi mentor grup bulanan sesuai bidangmu.":
    "Join a monthly group mentor session in your field.",
  "Pesan": "Book",
  "Ruang sesi": "Session room",
  "menit": "min",
  "Gabung panggilan video": "Join video call",
  "Catatan sesi": "Session notes",
  "Tandai selesai": "Mark complete",
  "Sesi selesai!": "Session complete!",
  "Sampai jumpa bulan depan.": "See you next month.",
  // Referral
  "Ajak 3, dapat 1 bulan gratis": "Invite 3, get 1 month free",
  "Setiap teman yang menyelesaikan diagnostik membawamu satu langkah lebih dekat.":
    "Every friend who finishes the diagnostic brings you one step closer.",
  "Tersalin": "Copied",
  "Salin": "Copy",
  "Bagikan via WhatsApp": "Share via WhatsApp",
  // Alumni
  "Komunitas tertutup · Profesional": "Private community · Pro",
  "Perempuan yang sudah berdiri — saling menarik naik.": "Women who've made it — pulling each other up.",
  "Alumni terverifikasi": "Verified alumni",
  // Payment
  "Pembayaran": "Payment",
  "Paket": "Plan",
  "Ditagih bulanan": "Billed monthly",
  "tahun": "year",
  "Metode pembayaran": "Payment method",
  "Bayar": "Pay",
  "Pembayaran aman · batal kapan saja": "Secure payment · cancel anytime",
  // Journey quick actions
  "Alat bantumu": "Your tools",
  "Tanya Asisten": "Ask Assistant",
  "Siapkan CV": "Prep CV",
  "Pesan Mentor": "Book Mentor",
  "Latihan Interview": "Mock Interview",
  "Ajak teman": "Invite friends",
  "Onboarding": "Onboarding",
  "Coba prototipe langsung di kanan →": "Try the live prototype on the right →",
  "Empat tingkat, satu misi": "Four tiers, one mission",
  "Naik tingkat saat kamu siap.": "Level up when you're ready.",
  "Mulai": "Start",
  "gratis": "free",
  "Geser tabel ke samping untuk melihat semua →": "Swipe the table sideways to see all →",
  "Pilih tingkatmu": "Choose your tier",
  "Mulai gratis": "Start free",
  "Pilih": "Choose",
  "Fitur ini terbuka di tingkat berbayar": "This feature unlocks on a paid tier",
  "batal kapan saja": "cancel anytime",
  "Diagnostik, Jalur Karierku, & telusur peluang": "Diagnostic, Jalur Karierku & browsing opportunities",
  "Bandingkan semua paket": "Compare all plans",
  // Funnel stage labels
  "Awareness": "Awareness", "Engagement": "Engagement", "Consideration": "Consideration",
  "Activation": "Activation", "Action": "Action", "Outcome": "Outcome", "Advocacy": "Advocacy",
  "Visited": "Visited", "Engaged": "Engaged", "Diagnostic": "Diagnostic", "Saved": "Saved",
  "Verified outcome": "Verified outcome", "Referred": "Referred",
  // WhatsApp
  "Hai": "Hi",
  "kursus Solar PV berdanai tutup 5 hari lagi — mau linknya?":
    "your funded Solar PV course closes in 5 days — want the link?",
  "Kirim linknya": "Send the link",
  "selamat! Mau bagikan kisahmu untuk menyemangati perempuan lain?":
    "congratulations! Want to share your story to inspire other women?",
  "Bagikan": "Share",
  "pendaftaranmu di":  "your enrollment in",
  "tercatat. Kami pandu langkah selanjutnya.": "is recorded. We'll guide your next step.",
  "Lihat progres": "See progress",
  // Profile
  "Akun & langganan": "Account & subscription",
  "Detail akunmu": "Your account",
  "Edit profil": "Edit profile",
  "Nama": "Name",
  "Email": "Email",
  "Telepon": "Phone",
  "Kota": "City",
  "Tahap hidup": "Life stage",
  "Bidang minat": "Interests",
  "Bergabung": "Joined",
  "Langgananmu": "Your subscription",
  "Aktif sampai": "Active until",
  "Ubah paket": "Change plan",
  "Batalkan langganan": "Cancel subscription",
  "Pilih paket Srijau": "Choose your Srijau plan",
  "Semua paket mencakup akses kursus & green-job match-making.":
    "All plans include course access & green-job match-making.",
  "Paket saat ini": "Current plan",
  "Pilih paket ini": "Choose this plan",
  "Paling populer": "Most popular",
  "Yakin ingin membatalkan?": "Cancel subscription?",
  "Kamu akan kembali ke paket Bibit (gratis) di akhir periode tagihan.":
    "You'll return to the free Seed plan at the end of your billing period.",
  "Ya, batalkan": "Yes, cancel",
  "Tidak, tetap berlangganan": "No, keep my plan",
  "Bahasa": "Language",
  "Indonesia": "Indonesian",
  "Inggris": "English",
  "Keluar": "Sign out",
  "Simpan perubahan": "Save changes",
  "Tutup": "Close",
  "Pengaturan": "Settings",
  // v8 additions
  "Kami simpan progresmu sebelumnya.": "We saved your earlier progress.",
  "Lanjut dari Step": "Continue from Step",
  "Lanjutkan": "Continue",
  "Mulai ulang": "Start over",
  "Diagnostik ini bisa diisi tanpa daftar. Kami simpan jawabanmu sementara di browser kamu — kalau mau simpan permanen dan akses dari device lain, kamu bisa daftar di akhir.":
    "You can fill this in without registering. We save your answers temporarily in your browser — to save them permanently and access from another device, register at the end.",
  "Keluar dari form?": "Leave the form?",
  "Progres yang belum disimpan akan hilang.": "Unsaved progress will be lost.",
  "Batal": "Cancel",
  "Keluar form": "Leave",
  "Tipe kerja": "Work type",
  "Komitmen": "Commitment",
  "Tingkat": "Level",
  "Usia ramah": "Age-friendly",
  "Semua": "All",
  "On-site": "On-site",
  "Penuh waktu": "Full time",
  "Paruh waktu": "Part time",
  "Freelance": "Freelance",
  "Kontrak": "Contract",
  "Menengah": "Mid-level",
  "Senior": "Senior",
  "Ramah usia matang (40+)": "Mature-age friendly (40+)",
  "Belum punya Jalur Karierku?": "No Jalur Karierku yet?",
  "Cek 90 detik biar rekomendasi lebih akurat": "Check in 90 seconds for sharper recommendations",
  // Tweaks UI strings (panel itself)
  "Pengguna": "User",
  "Demo": "Demo",
  "Debug": "Debug",
  "Tampilkan funnel stage": "Show funnel stage",
  "Auto-nudge WhatsApp": "Auto-nudge WhatsApp",
  "Reset prototipe": "Reset prototype",
  "Mulai dari awal": "Start from scratch",
  "Picu nudge WhatsApp": "Trigger WhatsApp nudge",
  "Tampilkan toast": "Show toast",
};

// English versions of long-form content that isn't keyed in STRINGS_EN.
// Stories and diagnostic questions live here.
const STORIES_EN = {
  dewi: {
    role: "Student → Solar Project Coordinator",
    hook: "I thought green careers were only for male engineers. I was wrong.",
    body: [
      "Final year of an environmental science degree and I was panicking. Every friend was talking about startups or banking — I had no plan.",
      "One night I joined a free webinar on solar energy. The speaker was a woman, not much older than me. She said the industry would need thousands of people in five years, and half of them could start from any bachelor's degree.",
      "I took a six-week funded PV course. Three months later I was a field coordinator on a 200 kWp project in Bandung. First paycheck: Rp 9 million.",
      "What I want to say to you: you don't have to know everything. You just have to know the first step.",
    ],
  },
  sari: {
    role: "Admin → ESG Analyst",
    hook: "Seven years as an admin. Now I write ESG reports for listed companies.",
    body: [
      "I didn't hate my admin job. But I knew I wanted more.",
      "The 8-week ESG Reporting certification — paid by a scholarship — was my biggest bet. I have three clients now.",
      "My message: your admin experience isn't baggage. It's capital.",
    ],
  },
  rina: {
    role: "Returning mother → Green Finance Data Analyst",
    hook: "Four-year career gap. Recovered through a remote role I found on Srijau.",
    body: [
      "Two small kids. I can't do 9-to-6 at an office. But I didn't want to stop working.",
      "I found a Green Finance Data Analyst role — remote, flexible, beginner-friendly. Now I work from home and my brain is alive again.",
    ],
  },
  lestari: {
    role: "Ex-mining admin → Solar O&M Technician",
    hook: "The coal mine closed. I thought it was over. It was just the start.",
    body: [
      "After the layoff I joined a just-transition program in my region. A three-month funded solar course.",
      "Now I service panels at a 5 MW solar farm near home. Better pay than the mine. And clean lungs.",
    ],
  },
  maya: {
    role: "Soap maker → Funded green entrepreneur",
    hook: "I had a great product. What I didn't have: capital and B2B buyers.",
    body: [
      "My eco-friendly soaps sold well at local markets but I was stuck at small scale. Working capital was tight. I didn't know where to find grants or corporate buyers.",
      "Through Srijau I took a 4-week Green Entrepreneurship course — flexible, online — and was paired with a funding mentor.",
      "Three months later: a Rp 50 million BAPPENAS grant, supply contracts with two boutique hotels, and my small team grew from one to four people.",
      "Green careers aren't just 'finding a job'. For some of us, it means building our own company.",
    ],
  },
  yanti: {
    role: "Honorary teacher → SME sustainability consultant",
    hook: "At 44 I thought it was too late. My mature experience turned out to be the asset.",
    body: [
      "Twenty years as an honorary teacher. The pay was small, but I knew how to guide people through learning and build things from nothing.",
      "Through Srijau I took a sustainability course for SMEs. My teaching and classroom-organizing experience was capital — now I help small businesses set up eco-friendly practices.",
      "My message for women 40+: your mature experience isn't baggage. It's exactly what's wanted.",
    ],
  },
};

const DIAGNOSTIC_EN = [
  {
    q: "What stage of life are you in?",
    helper: "Just to tailor your path — not to judge.",
    options: ["Student / vocational", "Undergrad / fresh grad", "Working", "Returning to work", "Entrepreneur"],
  },
  {
    q: "Which green field interests you?",
    helper: "Pick the one that intrigues you most.",
    options: ["Solar energy", "Waste & circularity", "Agritech", "Green finance", "Sustainable fashion", "Conservation", "ESG / policy"],
  },
  {
    q: "Highest level of education?",
    options: ["High school / vocational", "Diploma", "Bachelor's", "Master's+"],
  },
  {
    q: "What do you need from work / training?",
    helper: "Pick as many as you want — we'll filter to your reality.",
    options: ["Remote", "Flexible hours", "Funded training", "Near my location"],
  },
  {
    q: "What's your main goal right now?",
    options: ["Find a job", "Take a course", "Get certified", "Start a green business", "Volunteer / contribute"],
  },
  {
    q: "How many hours per week can you spare?",
    options: ["< 5 hours", "5 – 10 hours", "> 10 hours"],
  },
  {
    q: "How confident do you feel about green careers?",
    helper: "Honest answers — we adapt our tone, not your access.",
    options: ["Just exploring", "Fairly confident", "Very confident"],
  },
];

const PATHWAYS_EN = {
  surya_student: { title: "Solar Project Coordinator",
    have: ["Background in environmental science", "Communication & coordination"],
    need: [
      { label: "Solar PV course (6 weeks)", note: "2 funded options" },
      { label: "1 field internship", note: null },
    ],
    badges: ["Hiring now", "Entry-friendly", "Bandung"],
    proof: "214 women started this path.",
  },
  esg_working: { title: "ESG / Sustainability Analyst",
    have: ["Admin / reporting experience", "Attention to detail"],
    need: [
      { label: "ESG Reporting certification (8 weeks)", note: "Scholarship available" },
    ],
    badges: ["Hiring now", "Hybrid OK", "Jakarta"],
    proof: "182 admin-background women moved into this path.",
  },
  gf_remote: { title: "Green Finance Data Analyst (Remote)",
    have: ["Disciplined self-direction", "Basic analytical skill"],
    need: [
      { label: "Green Finance mini-course (4 weeks)", note: null },
      { label: "1 basic data certification", note: "Funded" },
    ],
    badges: ["Remote", "Flexible", "Beginner-friendly"],
    proof: "96 returning mothers re-entered work through this path.",
  },
  om_transition: { title: "Solar O&M Technician",
    have: ["Field / operational experience", "Safety discipline"],
    need: [{ label: "Solar O&M course (3 months)", note: "Just-transition program" }],
    badges: ["Just transition", "Hiring now", "Local"],
    proof: "63 ex-mining workers moved through this path.",
  },
  default: { title: "Junior Sustainability Specialist",
    have: ["Genuine interest in environmental issues"],
    need: [{ label: "Foundations of Sustainability (4 weeks)", note: "1 funded option" }],
    badges: ["Hiring now", "Multi-sector"],
    proof: "412 women started here.",
  },
  wirausaha_builder: { title: "Funded Green Entrepreneur",
    have: ["A running product / business", "Local market network"],
    need: [
      { label: "Green Entrepreneurship course (4 weeks)", note: "Online, flexible" },
      { label: "Funding mentorship & grant mapping", note: "1-on-1 mentor session" },
      { label: "Eco-product certification", note: "Partner-subsidized" },
    ],
    badges: ["Grants available", "Funding mentor", "Online"],
    proof: "87 women entrepreneurs secured grants/investment through this path.",
  },
};

// ============================================================
//  VALUE STREAM — the 10-stage journey viewed as a flow system.
//  Each stage carries operations metrics so we can reason about
//  lead time, cycle time, throughput, capacity & bottlenecks.
//  `in`/`out` = users per month entering / clearing the stage.
//  cycleDays  = avg time a user dwells in the stage.
//  wip        = users currently in-progress in the stage.
//  capacity   = max users/month the stage can serve (null = elastic/automated).
//  human      = stage relies on scarce human capacity (mentors, reviewers, employers).
// ============================================================
const VALUE_STREAM = {
  // CURRENT state — before the tiered acceleration layer.
  current: [
    { key: "discovery",  stage: "Discovery",            in: 10000, out: 4200, cycleDays: 1,  wip: 360, capacity: null, human: false },
    { key: "engagement", stage: "Engagement",           in: 4200,  out: 2600, cycleDays: 2,  wip: 320, capacity: null, human: false },
    { key: "consider",   stage: "Consideration",        in: 2600,  out: 1900, cycleDays: 1,  wip: 150, capacity: null, human: false },
    { key: "activation", stage: "Activation",           in: 1900,  out: 1240, cycleDays: 4,  wip: 280, capacity: null, human: false },
    { key: "onboarding", stage: "Onboarding",           in: 1240,  out: 1040, cycleDays: 1,  wip: 70,  capacity: null, human: false },
    { key: "skill",      stage: "Skill Building",       in: 1040,  out: 700,  cycleDays: 35, wip: 540, capacity: 1500, human: false, note: "kursi kursus mitra" },
    { key: "match",      stage: "Matchmaking",          in: 700,   out: 430,  cycleDays: 12, wip: 220, capacity: null, human: false, note: "pencarian manual" },
    { key: "assist",     stage: "Application & Assist",  in: 430,   out: 230,  cycleDays: 21, wip: 250, capacity: 120,  human: true,  bottleneck: true, note: "kapasitas mentor + review CV" },
    { key: "outcome",    stage: "Outcome & Validation",  in: 230,   out: 168,  cycleDays: 42, wip: 130, capacity: null, human: true,  note: "latensi verifikasi employer" },
    { key: "advocacy",   stage: "Advocacy",             in: 168,   out: 38,   cycleDays: 5,  wip: 30,  capacity: null, human: false },
  ],
  // OPTIMIZED state — after the tiered layer (AI assistant, active matchmaking
  // push, WIP limit, "Siap Aplikasi" quality gate, warm intros, async verify).
  optimized: [
    { key: "discovery",  stage: "Discovery",            in: 10000, out: 4600, cycleDays: 1,  wip: 300, capacity: null, human: false },
    { key: "engagement", stage: "Engagement",           in: 4600,  out: 3100, cycleDays: 1,  wip: 240, capacity: null, human: false },
    { key: "consider",   stage: "Consideration",        in: 3100,  out: 2500, cycleDays: 1,  wip: 120, capacity: null, human: false },
    { key: "activation", stage: "Activation",           in: 2500,  out: 1950, cycleDays: 2,  wip: 160, capacity: null, human: false },
    { key: "onboarding", stage: "Onboarding",           in: 1950,  out: 1720, cycleDays: 1,  wip: 60,  capacity: null, human: false },
    { key: "skill",      stage: "Skill Building",       in: 1720,  out: 1280, cycleDays: 28, wip: 470, capacity: 2400, human: false, note: "kursi diperluas + self-paced" },
    { key: "match",      stage: "Matchmaking",          in: 1280,  out: 1010, cycleDays: 4,  wip: 150, capacity: null, human: false, note: "push 5 match/mgg, WIP-limit" },
    { key: "assist",     stage: "Application & Assist",  in: 1010,  out: 720,  cycleDays: 9,  wip: 180, capacity: 900,  human: true,  note: "Asisten AI 24/7 + gate Siap Aplikasi" },
    { key: "outcome",    stage: "Outcome & Validation",  in: 720,   out: 540,  cycleDays: 24, wip: 150, capacity: null, human: true,  bottleneck: true, note: "verifikasi async + warm intro" },
    { key: "advocacy",   stage: "Advocacy",             in: 540,   out: 162,  cycleDays: 4,  wip: 60,  capacity: null, human: false },
  ],
};

// The acceleration levers — each maps a tier capability to the flow metric it
// improves. This is the operations story behind the tier model.
const LEVERS = [
  {
    key: "ai-assist",
    title: "Asisten Karier AI 24/7",
    tier: "Akselerasi+",
    targets: "assist",
    metric: "Kapasitas + Cycle time",
    effect: "Kapasitas tahap Assist 120 → 900/bln (elastis). Cycle time 21 → 9 hari.",
    en: { title: "AI Career Assistant 24/7", metric: "Capacity + Cycle time", effect: "Assist-stage capacity 120 → 900/mo (elastic). Cycle time 21 → 9 days." },
  },
  {
    key: "active-match",
    title: "Matchmaking aktif (push 5/mgg)",
    tier: "Akselerasi+",
    targets: "match",
    metric: "Cycle time + Throughput",
    effect: "Dari pull manual → push. Cycle 12 → 4 hari, throughput +135%.",
    en: { title: "Active matchmaking (push 5/wk)", metric: "Cycle time + Throughput", effect: "From manual pull → push. Cycle 12 → 4 days, throughput +135%." },
  },
  {
    key: "wip-limit",
    title: "Batas WIP 5 match/minggu",
    tier: "Akselerasi+",
    targets: "match",
    metric: "WIP / fokus",
    effect: "Membatasi work-in-progress agar fokus & konversi naik (prinsip kanban).",
    en: { title: "WIP limit: 5 matches/week", metric: "WIP / focus", effect: "Caps work-in-progress so focus & conversion rise (kanban principle)." },
  },
  {
    key: "ready-gate",
    title: "Gate “Siap Aplikasi”",
    tier: "Akselerasi+",
    targets: "assist",
    metric: "Quality / rework",
    effect: "Hanya kandidat siap masuk antrian employer → mengurangi rework hilir.",
    en: { title: "“Application-Ready” gate", metric: "Quality / rework", effect: "Only ready candidates enter the employer queue → less downstream rework." },
  },
  {
    key: "warm-intro",
    title: "Warm intro ke employer",
    tier: "Profesional",
    targets: "outcome",
    metric: "Lead time + Konversi",
    effect: "Melewati antrian lamaran dingin. Konversi Assist → Outcome +24pp.",
    en: { title: "Warm intros to employers", metric: "Lead time + Conversion", effect: "Skips the cold-application queue. Assist → Outcome conversion +24pp." },
  },
  {
    key: "async-verify",
    title: "Verifikasi outcome async",
    tier: "Berbayar",
    targets: "outcome",
    metric: "Cycle time",
    effect: "Self-report dulu, verifikasi employer berjalan paralel. Cycle 42 → 24 hari.",
    en: { title: "Async outcome verification", metric: "Cycle time", effect: "Self-report first, employer verify runs in parallel. Cycle 42 → 24 days." },
  },
  {
    key: "group-mentor",
    title: "Mentor grup (1-ke-banyak)",
    tier: "Pemula+",
    targets: "assist",
    metric: "Kapasitas mentor",
    effect: "Amortisasi kapasitas mentor langka lewat sesi grup, bukan 1-on-1.",
    en: { title: "Group mentoring (1-to-many)", metric: "Mentor capacity", effect: "Amortizes scarce mentor capacity via group sessions, not 1-on-1." },
  },
];

// Helper: derive summary KPIs from a value-stream array.
function streamKpis(stream) {
  const leadTime = stream.reduce((s, x) => s + x.cycleDays, 0);
  const outcomes = stream.find(x => x.key === "outcome")?.out || 0;
  const top = stream[0]?.in || 1;
  const bottleneck = stream.find(x => x.bottleneck) || null;
  const e2eConversion = +((outcomes / top) * 100).toFixed(1);
  // Bottleneck utilization = WIP-driven demand vs capacity.
  const util = bottleneck && bottleneck.capacity
    ? Math.round((bottleneck.in / bottleneck.capacity) * 100)
    : null;
  return { leadTime, outcomes, e2eConversion, bottleneck, util };
}

// ============================================================
//  MATCHMAKING — 5 dummy matches with transparent score breakdown.
//  Score = skill·0.35 + constraint·0.30 + location·0.15 + lifestage·0.10 + interest·0.10
// ============================================================
const MATCHES = [
  {
    id: "m1", title: "Koordinator Proyek Surya", org: "SuryaNusantara", city: "Bandung",
    match: 87, chips: ["Skill 88%", "Pemula ✓", "Didanai ✓"],
    breakdown: { skill: 88, constraint: 90, location: 95, lifestage: 80, interest: 92 },
    why: "Latar sains-lingkunganmu + kebutuhan pendanaan cocok dengan peran entry-level berdana ini di kotamu.",
    enWhy: "Your environmental-science background + funding needs fit this funded entry role in your city.",
    kind: "job",
  },
  {
    id: "m2", title: "Analis Energi Terbarukan Junior", org: "EBT Lab", city: "Jakarta",
    match: 82, chips: ["Skill 80%", "Pemula ✓"],
    breakdown: { skill: 80, constraint: 78, location: 70, lifestage: 85, interest: 90 },
    why: "Minat energi suryamu kuat; lokasi sedikit lebih jauh tapi peran sangat ramah pemula.",
    enWhy: "Strong solar interest; location a bit farther but the role is very beginner-friendly.",
    kind: "job",
  },
  {
    id: "m3", title: "Asisten Riset Climate Tech", org: "IESR", city: "Jakarta / Hybrid",
    match: 79, chips: ["Fleksibel ✓", "Skill 76%"],
    breakdown: { skill: 76, constraint: 88, location: 72, lifestage: 82, interest: 80 },
    why: "Format hybrid menghormati realitasmu; cocok untuk membangun portofolio riset.",
    enWhy: "Hybrid format respects your reality; great for building a research portfolio.",
    kind: "job",
  },
  {
    id: "m4", title: "Magang Solar Engineering", org: "Xurya", city: "Bandung",
    match: 76, chips: ["Pemula ✓", "Didanai ✓"],
    breakdown: { skill: 70, constraint: 84, location: 95, lifestage: 70, interest: 88 },
    why: "Magang berdana di kotamu — pintu masuk cepat ke pengalaman lapangan surya.",
    enWhy: "A funded internship in your city — a fast door into hands-on solar experience.",
    kind: "course",
  },
  {
    id: "m5", title: "Sustainability Analyst Intern", org: "Green Indo", city: "Remote",
    match: 74, chips: ["Remote ✓", "Skill 72%"],
    breakdown: { skill: 72, constraint: 92, location: 60, lifestage: 78, interest: 76 },
    why: "Sepenuhnya remote — fleksibilitas maksimum sambil kamu menyelesaikan kursus.",
    enWhy: "Fully remote — maximum flexibility while you finish your course.",
    kind: "job",
  },
];

const SCORE_DIMS = [
  { key: "skill",     label: "Kecocokan skill",  en: "Skill fit",      weight: 35 },
  { key: "constraint",label: "Kecocokan kendala", en: "Constraint fit", weight: 30 },
  { key: "location",  label: "Lokasi",           en: "Location",       weight: 15 },
  { key: "lifestage", label: "Tahap hidup",      en: "Life stage",     weight: 10 },
  { key: "interest",  label: "Minat",            en: "Interest",       weight: 10 },
];

// ---- Mentors (4) ----
const MENTORS = [
  { id: "anindya",  name: "Bu Anindya",  exp: "12 thn industri surya",      enExp: "12 yrs in solar industry",      city: "Bandung",  field: "Energi surya", initials: "AN", tone: "var(--gold)" },
  { id: "kirana",   name: "Mbak Kirana", exp: "ESG analyst senior",         enExp: "Senior ESG analyst",            city: "Jakarta",  field: "ESG", initials: "KR", tone: "var(--srijau-forest)" },
  { id: "maharani", name: "Bu Maharani", exp: "Green finance · ibu 2 anak", enExp: "Green finance · mom of 2",      city: "Jakarta",  field: "Green finance", initials: "MH", tone: "var(--srijau-wine)" },
  { id: "bayu",     name: "Pak Bayu",    exp: "O&M surya regional",         enExp: "Regional solar O&M",            city: "Sumatra",  field: "Transisi", initials: "BY", tone: "var(--clay)" },
];

const MENTOR_SLOTS = ["Sen 10:00", "Sel 14:00", "Rab 09:30", "Kam 16:00", "Jum 11:00"];

// ---- Outcome timeline (for Hasil & Validasi) ----
const OUTCOMES = [
  { at: "+6 minggu",  enAt: "+6 weeks",  label: "Terdaftar di kursus “Dasar Solar PV”", enLabel: "Enrolled in “Solar PV Basics”", status: "self", by: null },
  { at: "+12 minggu", enAt: "+12 weeks", label: "Sertifikasi PV Dasar selesai", enLabel: "Solar PV Basics certification completed", status: "verified", by: "GreenSkills Academy" },
  { at: "+6 bulan",   enAt: "+6 months", label: "Diterima sebagai Junior Solar Coordinator", enLabel: "Hired as Junior Solar Coordinator", status: "verified", by: "SuryaNusantara" },
];

// ---- AI Career Assistant — scripted quick replies ----
const ASSIST_PROMPTS = [
  { q: "Bagaimana cara siapkan CV?", en: "How do I prep my CV?",
    a: "Mulai dari Jalur Karierku-mu — aku tarik skill yang sudah kamu punya. Lalu jalankan Review CV (1 menit) dan aku tandai 3 perbaikan prioritas. Mau aku buka CV Builder?",
    enA: "Start from your Jalur Karierku — I'll pull the skills you already have. Then run the CV Review (1 min) and I'll flag 3 priority fixes. Want me to open the CV Builder?" },
  { q: "Lowongan mana yang paling cocok?", en: "Which job fits me best?",
    a: "Match teratasmu minggu ini: Koordinator Proyek Surya (87%) — skill cocok 88%, berdana, di Bandung. Mau lihat “Mengapa kamu cocok?”",
    enA: "Your top match this week: Solar Project Coordinator (87%) — 88% skill fit, funded, in Bandung. Want to see “Why this fits you”?" },
  { q: "Kursusnya gratis?", en: "Is the course free?",
    a: "Untuk jalurmu, kursus Solar PV 6 minggu punya 2 opsi berdana — biaya Rp 0 untukmu. Tenggat pendaftaran 5 hari lagi. Aku kirim linknya via WhatsApp?",
    enA: "For your path, the 6-week Solar PV course has 2 funded options — Rp 0 for you. Enrollment closes in 5 days. Shall I send the link via WhatsApp?" },
];

// ============================================================
//  EXPERT SHARE — interviews with women leaders in the green economy.
//  Distinct from STORIES (personal journeys): these are practitioner Q&A
//  pieces. Bilingual via {id, en} fields, resolved with trL(field, lang).
//  Answer bodies are stored as paragraph arrays so they render as articles.
// ============================================================
const EXPERTS = [
  {
    id: "falasifah",
    name: "Falasifah",
    org: "Albitec — PT Alga Bioteknologi Indonesia",
    city: "Jawa Tengah",
    initials: "F",
    icon: "Leaf",
    bg: "linear-gradient(135deg, #234A39 0%, #2E6951 45%, #C89B5C 100%)",
    role: { id: "Direktur Eksekutif", en: "Executive Director" },
    field: { id: "Bio-ekonomi hijau · Spirulina", en: "Green bio-economy · Spirulina" },
    hook: {
      id: "Spirulina bukan sekadar komoditas — ia bagian dari solusi ekonomi hijau yang berkelanjutan.",
      en: "Spirulina isn't just a commodity — it's part of a sustainable green-economy solution.",
    },
    intro: {
      id: "Perempuan pemimpin di industri bio-ekonomi hijau berbasis sumber daya lokal Jawa Tengah yang telah menembus pasar global — dari riset spirulina hingga forum Algae Europe. Bagaimana bisnis berbasis sumber daya alam lokal bisa menjadi green job yang nyata, dan peran perempuan sebagai penggeraknya.",
      en: "A woman leading a green bio-economy built on local Central Java resources that has reached global markets — from spirulina research to the Algae Europe forum. How a business rooted in local natural resources becomes a real green job, and the role of women as its driving force.",
    },
    qa: [
      {
        q: {
          id: "Bisa Ibu ceritakan awal mula mendirikan Albitec — apa yang membuat Ibu memilih spirulina, dan bagaimana Ibu melihat ini sebagai bagian dari ekonomi hijau?",
          en: "Can you tell us how Albitec began — what made you choose spirulina, and how do you see it as part of the green economy?",
        },
        a: {
          id: [
            "Albitec berawal dari riset spirulina yang saya mulai pada 2018. Latar belakang saya di bidang biologi membuat saya dekat dengan dunia mikroalga dan melihat potensinya yang sangat besar. Saya juga pernah ke Rote, NTT, dan melihat langsung banyak anak mengalami stunting — dari situ saya sadar persoalan nutrisi masih jadi tantangan besar di Indonesia.",
            "Tanpa nutrisi yang baik, kesehatan manusia tidak optimal. Kebutuhan protein tinggi juga penting di sektor peternakan, sementara harga sumber protein masih mahal. Spirulina punya kandungan protein sangat tinggi dan bisa dimanfaatkan sebagai pupuk karena nutrisinya mudah diserap tanaman.",
            "Dibanding mikroalga lain, spirulina relatif lebih mudah dibudidayakan. Ia juga menyerap karbon dioksida lewat fotosintesis dan menghasilkan oksigen dengan cepat — potensinya menyerap karbon jauh lebih besar dibanding pohon.",
            "Karena saya tumbuh di komunitas pecinta lingkungan, saya melihat spirulina bukan sekadar komoditas bisnis, tetapi bagian dari solusi ekonomi hijau yang berkelanjutan. Dari situ saya yakin mikroalga bisa jadi potensi besar untuk masa depan green economy Indonesia.",
          ],
          en: [
            "Albitec began with spirulina research I started in 2018. My background in biology kept me close to the world of microalgae, and I saw its enormous potential. I had also visited Rote, in East Nusa Tenggara, and seen firsthand how many children still suffer from stunting — that made me realize nutrition is still a major challenge in Indonesia.",
            "Without good nutrition, human health can't be optimal. High-protein needs also matter in livestock farming, yet protein sources remain expensive. Spirulina has very high protein content and can even be used as fertilizer because its nutrients are easily absorbed by plants.",
            "Compared with other microalgae, spirulina is relatively easy to cultivate. It also absorbs carbon dioxide through photosynthesis and produces oxygen very quickly — its carbon-capture potential is far greater than a tree's.",
            "Because I grew up in a community of environmentalists, I saw spirulina not merely as a business commodity but as part of a sustainable green-economy solution. That's where my conviction came from: microalgae can be a huge opportunity for the future of Indonesia's green economy.",
          ],
        },
      },
      {
        q: {
          id: "Bagaimana perjalanan awal membangun Albitec, dan apa saran praktis bagi perempuan muda yang ingin memulai meski dengan keterbatasan sumber daya? Apa tantangan terbesar saat menembus pasar internasional?",
          en: "What was the early journey of building Albitec like, and what practical advice would you give young women starting out with limited resources? What was the biggest challenge entering international markets?",
        },
        a: {
          id: [
            "Albitec resmi berdiri pada 2020, meski risetnya sudah dimulai sejak 2018. Perjalanan awalnya tidak mudah — saya dari jurusan biologi dan sama sekali tidak punya latar belakang bisnis, jadi saya harus banyak belajar, terutama membangun mindset sebagai entrepreneur.",
            "Saat kami mulai, pandemi Covid-19 sedang berlangsung. Kami sempat kesulitan karena keterbatasan pendanaan untuk membangun pabrik, bahkan beberapa kali merasa usaha ini hampir berhenti. Tapi saya percaya selalu ada jalan selama kita terus berusaha dan mau belajar.",
            "Soal keterbatasan sumber daya, modal itu bukan hanya soal uang. Yang paling penting justru kompetensi dan kemampuan komunikasi. Saya mendapat angel investor bukan lewat pitching formal, tapi karena bercerita tentang rasa penasaran dan ketertarikan saya pada mikroalga kepada orang yang ternyata punya visi sama.",
            "Untuk perempuan muda yang ingin memulai green startup: jangan takut memulai meski belum punya semuanya. Yang penting mau belajar, terus membangun kapasitas diri, dan mampu mengkomunikasikan apa yang ingin kita bangun.",
            "Saat masuk pasar internasional, tantangan terbesarnya memastikan kapasitas dan kualitas produk benar-benar sesuai standar global. Di Indonesia masih banyak pelaku usaha yang enggan mengurus sertifikasi atau birokrasi ekspor karena dianggap rumit — padahal peluang pasar luar negeri sangat besar. Standar spirulina di dalam dan luar negeri juga berbeda, jadi kita harus memahami pasar dan menyesuaikan produk.",
          ],
          en: [
            "Albitec was formally established in 2020, though the research had started back in 2018. The early journey wasn't easy — I came from biology with no business background at all, so I had to learn a lot, especially building an entrepreneur's mindset.",
            "When we started, the Covid-19 pandemic was underway. We struggled with limited funding to build the factory, and several times it felt like the venture might stop midway. But I believe there's always a way as long as we keep trying and keep learning.",
            "On limited resources — capital isn't only about money. What matters most is competence and the ability to communicate. I found my angel investor not through a formal pitch, but by sharing my curiosity and fascination with microalgae to someone who turned out to share the same vision.",
            "For young women who want to start a green startup: don't be afraid to begin even before you have everything. What matters is the willingness to learn, to keep building your own capacity, and to communicate what you want to build.",
            "Entering international markets, the biggest challenge was making sure product capacity and quality truly met global standards. In Indonesia many businesses are reluctant to handle certification or export bureaucracy because it seems complicated — yet the overseas market opportunity is enormous. Spirulina standards also differ at home and abroad, so you must understand the market and adapt the product.",
          ],
        },
      },
      {
        q: {
          id: "Keterampilan atau kompetensi apa yang paling dibutuhkan di industri bio-ekonomi hijau, dan bagaimana perempuan muda mempersiapkan diri?",
          en: "Which skills or competencies are most needed in the green bio-economy, and how can young women prepare for a career in this sector?",
        },
        a: {
          id: [
            "Kompetensi paling penting di bio-ekonomi hijau adalah kemampuan terus berinovasi. Kalau bicara bioteknologi, kesehariannya adalah research, research, and research — jadi kita harus punya curiosity tinggi dan selalu mau belajar hal baru.",
            "Selain kemampuan teknis, keterampilan bisnis dan komunikasi juga sangat penting. Sebagus apa pun produknya, kalau tidak bisa dijual dan dikomunikasikan dengan baik, ia tidak akan berkembang.",
            "Untuk perempuan muda, yang pertama perlu disiapkan adalah mindset. Jangan pandang ekonomi hijau hanya sebagai inovasi tanpa nilai ekonomi — justru peluang bisnisnya sangat besar, hanya saja masyarakat kita belum sepenuhnya aware.",
            "Karena itu, perkuat knowledge dan kemampuan komunikasi — terutama bagaimana menjelaskan nilai inovasi hijau kepada masyarakat. Membangun komunikasi dengan publik adalah salah satu kunci berkembang di sektor ini.",
          ],
          en: [
            "The most important competency in the green bio-economy is the ability to keep innovating. When you're in biotechnology, daily life is research, research, and research — so you need high curiosity and a constant willingness to learn new things.",
            "Beyond technical ability, business and communication skills are crucial. No matter how good your product is, if you can't sell and communicate it well, it won't grow.",
            "For young women, the first thing to prepare is mindset. Don't view the green economy as mere innovation with no economic value — its business opportunity is actually huge; our society just isn't fully aware of it yet.",
            "So strengthen your knowledge and your communication skills — especially how to explain the value of green innovation to the public. Building communication with the public is one of the keys to growing in this sector.",
          ],
        },
      },
      {
        q: {
          id: "Apakah ada momen ketika Ibu merasa diremehkan karena gender? Bagaimana Ibu meresponsnya?",
          en: "Was there a moment when you felt underestimated because of your gender? How did you respond?",
        },
        a: {
          id: [
            "Saya pernah beberapa kali diremehkan, terutama di masa awal. Saat itu saya bahkan belum lulus kuliah, jadi banyak yang meragukan kemampuan saya — terutama laki-laki. Mereka mempertanyakan apakah saya benar-benar mampu membangun pabrik sebesar itu dan memimpin proyek besar.",
            "Saya juga pernah diremehkan di sebuah forum profesional karena dianggap tidak punya pengalaman kerja formal. Meski aktif berorganisasi dan menjadi relawan, tetap ada anggapan saya tidak cukup kompeten. Orang yang meremehkan saya bahkan berlatar pendidikan luar negeri dan jauh lebih tinggi.",
            "Pengalaman itu membuat saya sadar masyarakat masih punya standar tertentu tentang pemimpin — harus laki-laki, berpendidikan tinggi, atau berpengalaman. Tapi bagi saya, satu-satunya cara merespons adalah membuktikan lewat kerja nyata.",
            "Sebanyak apa pun kita menjelaskan diri, itu tak akan mengubah pandangan orang kalau belum ada bukti. Jadi saya memilih fokus bekerja dan menunjukkan bahwa saya mampu. Sampai hari ini Albitec tetap bertahan, berkembang, dan terus berjalan.",
          ],
          en: [
            "I was underestimated several times, especially in the early days. Back then I hadn't even graduated, so many people doubted my abilities — men especially. They questioned whether I could really build a factory that size and lead a big project.",
            "I was also belittled at a professional forum because I was seen as lacking formal work experience. Even though I was active in organizations and volunteering, there was still an assumption that I wasn't competent enough. The person who looked down on me even had an overseas education and far higher credentials.",
            "That experience made me realize society still holds certain standards about leaders — they must be male, highly educated, or experienced. But for me, the only way to respond is to prove it through real work.",
            "No matter how much we explain ourselves, it won't change people's views without proof. So I chose to focus on the work and show that I was capable. To this day Albitec is still standing, growing, and moving forward.",
          ],
        },
      },
      {
        q: {
          id: "Apakah ada jaringan atau komunitas perempuan di sektor green economy / bioteknologi yang Ibu rekomendasikan untuk pemula?",
          en: "Are there women's networks or communities in the green economy / biotechnology you'd recommend for beginners?",
        },
        a: {
          id: [
            "Komunitas khusus perempuan di green economy atau bioteknologi sejauh ini memang belum banyak. Tapi saya aktif di beberapa jaringan seperti Konsorsium Bioteknologi Indonesia yang cukup banyak melibatkan perempuan.",
            "Untuk pemula, penting sekali bergabung dengan konsorsium, asosiasi, atau komunitas yang relevan. Dari sana kita bisa memperluas wawasan, membangun relasi, dan belajar dari pengalaman orang lain.",
            "Saya juga pernah ikut program Women Lead Ready to Explore di Australia yang seluruh pesertanya perempuan. Dari situ saya melihat perempuan punya tantangan berbeda dalam berbisnis — kadang lebih banyak memikirkan persoalan secara emosional dan mendalam. Justru karena itu, ekosistem yang saling mendukung sangat penting.",
            "Kalau belum ada komunitas yang sesuai, kenapa tidak membentuk sendiri? Saat ini saya sedang membangun asosiasi mikroalga Indonesia dan asosiasi carbon trading berbasis mikroalga untuk mendorong regulasi dan pengembangan ekosistemnya — membawa perspektif perempuan dalam prosesnya.",
          ],
          en: [
            "Women-specific communities in the green economy or biotechnology are still scarce. But I'm active in several networks such as the Indonesian Biotechnology Consortium, which involves quite a lot of women.",
            "For beginners, it's very important to join a consortium, association, or relevant community. From there you can broaden your horizons, build relationships, and learn from others' experiences.",
            "I also joined the Women Lead Ready to Explore program in Australia, where all the participants were women. There I saw that women face different challenges in business — sometimes weighing things more emotionally and deeply. And precisely because of that, a mutually supportive ecosystem is essential.",
            "If there's no suitable community yet, why not build one? Right now I'm building an Indonesian microalgae association and a microalgae-based carbon-trading association to push for regulation and ecosystem development — bringing a woman's perspective into the process.",
          ],
        },
      },
      {
        q: {
          id: "Bagaimana Ibu mendefinisikan ‘sukses’ dalam green business? Apakah definisinya berubah seiring waktu?",
          en: "How do you define ‘success’ in green business? Has your definition changed over time?",
        },
        a: {
          id: [
            "Bagi saya, sukses adalah kemampuan mencapai apa yang benar-benar ingin kita capai berdasarkan definisi kita sendiri, bukan standar orang lain. Ukuran sukses masyarakat berbeda-beda dan kadang membuat kita membandingkan diri.",
            "Sejak awal saya membangun Albitec dengan visi “rahmatan lil alamin” — memberi manfaat bagi semua makhluk. Jadi green business bukan hanya soal keuntungan ekonomi, tetapi juga tanggung jawab terhadap lingkungan dan ekosistem.",
            "Kami berusaha memastikan bisnis ini tidak hanya menguntungkan manusia, tapi juga memperhatikan pengolahan limbah dan bagaimana teknologi kami membantu lingkungan, tanaman, hingga ekosistem. Saya percaya prinsip “no one left behind” — tidak boleh ada yang tertinggal atau dirugikan.",
            "Di Albitec kami juga berusaha transparan dengan membuat sustainability report dan mempublikasikan Life Cycle Assessment (LCA). Kalau ditanya apakah definisi sukses berubah — tujuan besarnya tetap sama, hanya saja saya belajar bahwa kesuksesan besar dibangun dari banyak kesuksesan kecil sepanjang perjalanan.",
          ],
          en: [
            "For me, success is the ability to achieve what we truly want to achieve based on our own definition, not other people's standards. Society's measures of success vary and sometimes make us compare ourselves to others.",
            "From the start I built Albitec with a vision of “rahmatan lil alamin” — being of benefit to all creatures. So green business isn't only about economic profit, but also responsibility toward the environment and the ecosystem.",
            "We try to ensure this business doesn't only benefit humans, but also pays attention to waste processing and how our technology helps the environment, plants, and the whole ecosystem. I believe in the principle of “no one left behind” — no one should be left out or harmed.",
            "At Albitec we also strive for transparency by producing a sustainability report and publishing a Life Cycle Assessment (LCA). As for whether my definition of success has changed — the larger goal stays the same; I've simply learned that great success is built from many small successes along the way.",
          ],
        },
      },
    ],
    takeaways: {
      id: [
        "Modal bukan hanya uang — kompetensi dan komunikasi yang membuka pintu pendanaan.",
        "Mulai meski belum punya semuanya; bangun kapasitas diri sambil berjalan.",
        "Pasar global menuntut kualitas & sertifikasi — pahami pasarmu sebelum ekspor.",
        "Belum ada komunitasnya? Bentuk sendiri.",
      ],
      en: [
        "Capital isn't only money — competence and communication open the funding doors.",
        "Start before you have everything; build your capacity as you go.",
        "Global markets demand quality & certification — understand your market before exporting.",
        "No community yet? Build one yourself.",
      ],
    },
  },
];

// ============================================================
//  BIDANG HIJAU — 6 green-field explainer pages (/bidang/[slug]).
//  Punchy headline per field + 7-section structure. ID-first content.
// ============================================================
const BIDANG = [
  {
    slug: "surya", name: "Energi Surya", icon: "Sun",
    headline: "Karier energi surya tanpa background teknik",
    intro: "Industri surya Indonesia tumbuh cepat, dan tidak semua perannya butuh ijazah teknik. Banyak yang dimulai dari kemampuan koordinasi, komunikasi, dan kemauan belajar.",
    simple: "Energi surya itu memasang dan merawat panel yang mengubah matahari jadi listrik. Selain teknisi, ada peran koordinasi proyek, administrasi, penjualan, dan dukungan pelanggan — semua bagian dari satu proyek surya.",
    why: "Indonesia menargetkan 23% energi terbarukan pada 2025 dan ribuan tenaga surya baru menjelang 2030. Permintaan jauh lebih besar dari pasokan tenaga terlatih saat ini.",
    jobs: [
      { role: "Koordinator Proyek Surya", salary: "Rp 7–14 jt/bulan", bg: "Komunikasi, manajemen, atau lulusan baru yang teliti" },
      { role: "Teknisi O&M Surya", salary: "Rp 6–12 jt/bulan", bg: "SMK, pengalaman lapangan, atau transisi dari sektor energi lain" },
      { role: "Admin & Procurement Proyek", salary: "Rp 5–9 jt/bulan", bg: "Administrasi, akuntansi, atau logistik" },
      { role: "Sales Engineer Surya", salary: "Rp 8–18 jt/bulan", bg: "Penjualan, customer service, atau ritel" },
    ],
    stories: [
      { name: "Dewi", city: "Bandung", line: "Saya pilih ini karena bisa mulai dari S1 ilmu lingkungan, tanpa harus jadi insinyur." },
      { name: "Lestari", city: "Sumatra Selatan", line: "Setelah tambang tutup, kursus surya tiga bulan membuka pintu baru buat saya." },
      { name: "Putri", city: "Kupang", line: "Saya suka kerja lapangan, dan di sini setiap proyek terasa nyata." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "GreenSkills Academy: Solar PV Fundamentals — 6 minggu, ada opsi didanai." },
      { title: "Sertifikasi pertama", desc: "BNSP Skema Teknisi PLTS Fotovoltaik — diakui industri." },
      { title: "Mulai melamar", desc: "Tonjolkan proyek/kerja lapangan apa pun di CV; lamar lewat mitra Srijau." },
    ],
    mature40: null,
  },
  {
    slug: "green-finance", name: "Green Finance", icon: "Coins",
    headline: "Green Finance itu kerja apa?",
    intro: "Green Finance bukan cuma untuk lulusan ekonomi papan atas. Kalau kamu paham hitung-hitungan dan mau belajar konteks iklim, ada banyak pintu masuk.",
    simple: "Green Finance itu kerja di bank atau lembaga keuangan yang menilai apakah pinjaman, investasi, atau obligasi mendukung lingkungan atau tidak. Kamu tidak harus pakar lingkungan — yang penting paham angka dan mau belajar konteks iklim.",
    why: "Indonesia menargetkan investasi hijau sekitar Rp 3.500 triliun sampai 2030. Lembaga keuangan butuh banyak orang baru untuk menilai dan melaporkan risiko iklim.",
    jobs: [
      { role: "Climate Risk Analyst", salary: "Rp 10–22 jt/bulan", bg: "Aktuaria, statistik, atau analisis data" },
      { role: "Green Bond Specialist", salary: "Rp 9–20 jt/bulan", bg: "Perbankan, treasury, atau investasi" },
      { role: "Sustainable Finance Analyst", salary: "Rp 8–16 jt/bulan", bg: "Akuntansi, audit, atau keuangan" },
      { role: "Analis Data Green Finance (Remote)", salary: "Rp 7–14 jt/bulan", bg: "Analisis dasar, kerja mandiri yang disiplin" },
    ],
    stories: [
      { name: "Rina", city: "Palembang", line: "Saya pilih ini karena bisa remote dan tetap dekat dengan anak-anak." },
      { name: "Sari", city: "Jakarta", line: "Latar admin keuangan saya ternyata sangat berguna di sini." },
      { name: "Maya", city: "Surabaya", line: "Saya senang angka, dan di sini angka itu punya dampak ke bumi." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "Kursus Green Finance / Sustainable Finance — 4–6 minggu, sebagian didanai." },
      { title: "Sertifikasi pertama", desc: "Sertifikasi ESG/Sustainable Finance tier dasar yang diakui lembaga." },
      { title: "Mulai melamar", desc: "Tonjolkan kemampuan analisis & pelaporan di CV; lamar peran analyst pemula." },
    ],
    mature40: "Bidang ini sering mencari perempuan dengan pengalaman 10+ tahun di sektor lain — termasuk perbankan, audit, manajemen, atau pengajaran. Pengalaman matang adalah aset, bukan beban.",
  },
  {
    slug: "esg", name: "ESG", icon: "ClipboardCheck",
    headline: "ESG untuk pemula",
    intro: "ESG (Environmental, Social, Governance) adalah cara perusahaan melaporkan dampaknya ke lingkungan dan masyarakat. Banyak peran ESG cocok untuk latar non-teknis.",
    simple: "ESG itu memastikan perusahaan mencatat dan melaporkan dampaknya — emisi, perlakuan ke pekerja, tata kelola. Kamu mengumpulkan data, menyusun laporan, dan membantu perusahaan jadi lebih bertanggung jawab.",
    why: "Aturan pelaporan keberlanjutan untuk perusahaan publik makin ketat di Indonesia. Setiap perusahaan terbuka kini butuh tim yang bisa menyusun laporan ESG yang kredibel.",
    jobs: [
      { role: "ESG Analyst", salary: "Rp 8–18 jt/bulan", bg: "Akuntansi, audit, keuangan, atau apa saja yang detail-oriented" },
      { role: "Sustainability Reporting Specialist", salary: "Rp 7–15 jt/bulan", bg: "Komunikasi, jurnalisme, atau corporate communications" },
      { role: "ESG Data Coordinator", salary: "Rp 6–12 jt/bulan", bg: "Administrasi, manajemen data, atau riset" },
      { role: "Stakeholder Engagement Officer", salary: "Rp 8–16 jt/bulan", bg: "Humas, CSR, atau hubungan masyarakat" },
    ],
    stories: [
      { name: "Sari", city: "Jakarta", line: "Tujuh tahun jadi admin, sekarang saya menulis laporan ESG untuk perusahaan publik." },
      { name: "Indah", city: "Semarang", line: "Latar jurnalisme saya pas untuk menyusun narasi laporan keberlanjutan." },
      { name: "Wulan", city: "Medan", line: "Saya suka kerja rapi dan terstruktur — ESG memberi ruang untuk itu." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "GreenSkills Academy: ESG Fundamentals — 6 minggu, didanai." },
      { title: "Sertifikasi pertama", desc: "BNSP Skema Sustainability Analyst atau setara." },
      { title: "Mulai melamar", desc: "Tonjolkan ketelitian & kemampuan menyusun dokumen; lamar peran ESG Analyst pemula." },
    ],
    mature40: "Bidang ini sering mencari perempuan dengan pengalaman 10+ tahun di sektor lain — termasuk perbankan, audit, manajemen, atau pengajaran. Pengalaman matang adalah aset, bukan beban.",
  },
  {
    slug: "fashion", name: "Fashion Lestari", icon: "Shirt",
    headline: "Fashion lestari bisa jadi pekerjaan apa?",
    intro: "Fashion lestari bukan hanya soal desain baju ramah lingkungan. Ada rantai peran dari bahan, produksi, sampai pemasaran yang bertanggung jawab.",
    simple: "Fashion lestari itu membuat dan menjual pakaian dengan cara yang lebih sedikit merusak bumi — bahan daur ulang, produksi adil, dan mengurangi limbah. Perannya mulai dari sourcing bahan, quality, sampai brand & marketing.",
    why: "Industri tekstil Indonesia besar dan padat karya, tapi juga penyumbang limbah signifikan. Merek lokal makin dituntut transparan soal bahan dan produksinya.",
    jobs: [
      { role: "Sustainable Material Sourcer", salary: "Rp 6–12 jt/bulan", bg: "Tekstil, supply chain, atau procurement" },
      { role: "Circular Product Designer", salary: "Rp 7–15 jt/bulan", bg: "Desain produk, fashion, atau kriya" },
      { role: "Brand & Impact Storyteller", salary: "Rp 6–13 jt/bulan", bg: "Marketing, content, atau komunikasi" },
      { role: "Pengusaha Fashion Sirkular", salary: "Bervariasi (berbasis usaha)", bg: "Pengrajin, UMKM, atau wirausaha" },
    ],
    stories: [
      { name: "Maya", city: "Yogyakarta", line: "Dari pengrajin kecil, saya kini punya merek dengan bahan daur ulang." },
      { name: "Tari", city: "Bandung", line: "Saya pindah dari fast fashion ke merek lokal yang lebih jujur." },
      { name: "Nadia", city: "Bali", line: "Saya ceritakan asal-usul tiap produk — pembeli ternyata peduli." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "Kursus Sustainable Fashion / Circular Design — 4 minggu, online." },
      { title: "Sertifikasi pertama", desc: "Sertifikasi produk ramah lingkungan atau bahan berkelanjutan." },
      { title: "Mulai melamar", desc: "Bangun portofolio kecil; lamar ke merek lokal atau mulai usaha sendiri." },
    ],
    mature40: null,
  },
  {
    slug: "sampah", name: "Sampah & Sirkular", icon: "Recycle",
    headline: "Karier di pengelolaan sampah modern",
    intro: "Pengelolaan sampah modern jauh dari kesan kotor — ini soal data, sistem, dan ekonomi sirkular yang mengubah limbah jadi nilai.",
    simple: "Ekonomi sirkular itu memastikan barang dipakai ulang, didaur ulang, atau dijadikan bahan baru — bukan langsung dibuang. Perannya mulai dari mengelola bank sampah, menata sistem daur ulang, sampai merancang produk yang tidak menyisakan limbah.",
    why: "Indonesia menghasilkan jutaan ton sampah tiap tahun dan menargetkan pengurangan signifikan menuju 2030. Kota dan perusahaan butuh banyak orang untuk membangun sistem sirkular.",
    jobs: [
      { role: "Koordinator Bank Sampah", salary: "Rp 5–10 jt/bulan", bg: "Manajemen komunitas, operasional, atau sosial" },
      { role: "Circular Economy Analyst", salary: "Rp 8–16 jt/bulan", bg: "Analisis data, riset, atau lingkungan" },
      { role: "Waste-to-Value Specialist", salary: "Rp 7–14 jt/bulan", bg: "Operasional, teknik, atau supply chain" },
      { role: "Edukator & Program Officer", salary: "Rp 5–11 jt/bulan", bg: "Pendidikan, komunikasi, atau pengembangan masyarakat" },
    ],
    stories: [
      { name: "Ayu", city: "Surabaya", line: "Saya mulai dari kelola bank sampah RT, kini jadi koordinator wilayah." },
      { name: "Rani", city: "Denpasar", line: "Saya suka data — dan ternyata sampah penuh dengan data yang berguna." },
      { name: "Siti", city: "Makassar", line: "Mengubah limbah jadi nilai itu pekerjaan yang bikin bangga." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "Kursus Circular Economy / Waste Management — 4–6 minggu." },
      { title: "Sertifikasi pertama", desc: "Sertifikasi pengelolaan sampah / sirkular tier dasar." },
      { title: "Mulai melamar", desc: "Tonjolkan pengalaman komunitas/operasional; lamar ke kota atau startup sirkular." },
    ],
    mature40: null,
  },
  {
    slug: "konservasi", name: "Konservasi & Restorasi", icon: "TreePine",
    headline: "Konservasi alam: dari hobi ke profesi",
    intro: "Kecintaan pada alam bisa jadi karier nyata. Konservasi dan restorasi butuh beragam keahlian — bukan hanya ahli biologi.",
    simple: "Konservasi itu menjaga hutan, laut, dan satwa; restorasi itu memulihkan yang sudah rusak. Perannya mulai dari kerja lapangan, pengelolaan program, edukasi, sampai penggalangan dana dan komunikasi.",
    why: "Indonesia adalah salah satu negara dengan keanekaragaman hayati tertinggi di dunia, dan target restorasi lahan serta mangrove butuh ribuan tenaga terlatih.",
    jobs: [
      { role: "Field Conservation Officer", salary: "Rp 5–10 jt/bulan", bg: "Biologi, kehutanan, atau pengalaman lapangan" },
      { role: "Restoration Program Coordinator", salary: "Rp 7–14 jt/bulan", bg: "Manajemen program, sosial, atau lingkungan" },
      { role: "Conservation Communications", salary: "Rp 6–12 jt/bulan", bg: "Komunikasi, media, atau fotografi" },
      { role: "Fundraising & Grants Officer", salary: "Rp 7–15 jt/bulan", bg: "Penggalangan dana, hubungan donor, atau administrasi" },
    ],
    stories: [
      { name: "Lina", city: "Manado", line: "Hobi menyelam saya jadi pekerjaan menjaga terumbu karang." },
      { name: "Dewi", city: "Pontianak", line: "Saya mengelola program restorasi mangrove bersama warga." },
      { name: "Mira", city: "Jayapura", line: "Saya bercerita lewat foto, dan donor jadi peduli pada hutan kami." },
    ],
    steps: [
      { title: "Belajar dasar", desc: "Kursus Conservation / Restoration Basics — 4–8 minggu." },
      { title: "Sertifikasi pertama", desc: "Sertifikasi/pelatihan lapangan dari lembaga konservasi mitra." },
      { title: "Mulai melamar", desc: "Mulai dari volunteer/magang; lamar peran field atau program officer." },
    ],
    mature40: null,
  },
];

// ============================================================
//  INSIGHT — 18 short articles (3 per bidang). Mock bodies, real titles.
//  tag ∈ PEMULA | KARIER | SKILL | WIRAUSAHA | KESEHARIAN
// ============================================================
const ARTICLE_TAGS = {
  PEMULA:     { label: "PEMULA",     color: "var(--leaf)" },
  KARIER:     { label: "KARIER",     color: "var(--forest)" },
  SKILL:      { label: "SKILL",      color: "var(--clay)" },
  WIRAUSAHA:  { label: "WIRAUSAHA",  color: "#6b4a1e" },
  KESEHARIAN: { label: "KESEHARIAN", color: "var(--sage)" },
};
function mockBody(lead) {
  return [
    lead,
    "Banyak perempuan merasa bidang ini tertutup karena terdengar teknis atau penuh istilah asing. Padahal pintu masuknya lebih beragam dari yang dibayangkan — dari latar administrasi, komunikasi, sampai keuangan.",
    "Yang paling menentukan bukan ijazah tertentu, tapi kemauan belajar dan satu langkah pertama yang konkret: ikut kursus pendek, ambil sertifikasi dasar, atau magang singkat untuk merasakan pekerjaannya langsung.",
    "Di Srijau, kamu bisa memetakan langkah itu lewat Jalur Karierku, lalu menyambungkannya ke kursus dan lowongan yang cocok dengan realitasmu — remote, fleksibel, atau didanai.",
  ];
}
const ARTICLES = [
  // Energi Surya
  { id: "surya-1", bidang: "surya", tag: "PEMULA", minutes: 4, title: "Apa bedanya teknisi solar dan project manager solar?", preview: "Dua peran, dua jalur masuk — dan tidak keduanya butuh latar teknik.", body: mockBody("Orang sering mengira semua pekerjaan di energi surya berarti memanjat atap dan memasang panel. Kenyataannya, ada dua jalur besar yang sangat berbeda.") },
  { id: "surya-2", bidang: "surya", tag: "KARIER", minutes: 5, title: "5 perusahaan solar di Indonesia yang sering merekrut perempuan", preview: "Dari pengembang skala besar sampai EPC lokal yang membuka peran pemula.", body: mockBody("Industri surya Indonesia sedang haus tenaga, dan beberapa perusahaan secara aktif membuka peran ramah pemula untuk perempuan.") },
  { id: "surya-3", bidang: "surya", tag: "KESEHARIAN", minutes: 6, title: "Sehari di hidup Sales Solar Coordinator: dari kantor ke proyek", preview: "Bagaimana rasanya berpindah antara meeting klien dan kunjungan lapangan.", body: mockBody("Peran koordinator penjualan surya jarang monoton — paginya bisa di kantor menyusun proposal, siangnya di lokasi proyek bertemu calon klien.") },
  // Green Finance
  { id: "gf-1", bidang: "green-finance", tag: "PEMULA", minutes: 4, title: "Green Finance vs ESG vs Sustainability — apa bedanya?", preview: "Tiga istilah yang sering dicampur, dijelaskan dengan contoh sederhana.", body: mockBody("Green finance, ESG, dan sustainability sering dipakai bergantian, padahal ketiganya menunjuk hal yang berbeda dalam praktik kerja sehari-hari.") },
  { id: "gf-2", bidang: "green-finance", tag: "SKILL", minutes: 5, title: "Skill paling diminta di Green Finance: bukan cuma keuangan", preview: "Kemampuan bercerita dengan data sama pentingnya dengan hitung-hitungan.", body: mockBody("Banyak yang mengira green finance hanya soal angka. Kenyataannya, kemampuan menerjemahkan risiko iklim menjadi keputusan bisnis sama berharganya.") },
  { id: "gf-3", bidang: "green-finance", tag: "KARIER", minutes: 6, title: "Dari akuntan ke ESG analyst: 3 langkah transisi", preview: "Pengalaman audit dan ketelitian dokumen adalah modal awal yang kuat.", body: mockBody("Transisi dari akuntansi ke ESG bukan lompatan jauh — banyak skill inti yang sudah kamu punya tinggal diarahkan ke konteks keberlanjutan.") },
  // ESG
  { id: "esg-1", bidang: "esg", tag: "PEMULA", minutes: 3, title: "ESG itu apa? Penjelasan tanpa jargon", preview: "Environmental, Social, Governance — dan kenapa perusahaan butuh kamu.", body: mockBody("ESG terdengar rumit, tapi intinya sederhana: bagaimana sebuah perusahaan menjaga lingkungan, memperlakukan orang, dan mengatur dirinya sendiri.") },
  { id: "esg-2", bidang: "esg", tag: "KARIER", minutes: 5, title: "4 peran ESG yang sedang banyak dibuka di Indonesia", preview: "Dari analyst sampai reporting specialist — di mana permintaannya.", body: mockBody("Seiring aturan pelaporan keberlanjutan makin ketat, perusahaan publik membuka peran ESG yang sebelumnya belum pernah ada.") },
  { id: "esg-3", bidang: "esg", tag: "SKILL", minutes: 6, title: "Pelaporan keberlanjutan: skill yang nggak diajarkan di kampus", preview: "Cara menyusun laporan yang kredibel dan lolos audit.", body: mockBody("Menyusun laporan keberlanjutan adalah keterampilan praktis yang jarang masuk kurikulum — padahal sangat dicari di lapangan.") },
  // Fashion Lestari
  { id: "fashion-1", bidang: "fashion", tag: "PEMULA", minutes: 4, title: "Fashion lestari vs fast fashion: 5 perbedaan praktis", preview: "Bukan soal harga mahal, tapi cara bahan dan produksi diperlakukan.", body: mockBody("Fashion lestari sering disalahpahami sebagai sekadar 'mahal dan eksklusif'. Bedanya sebenarnya ada pada bahan, produksi, dan umur pakai.") },
  { id: "fashion-2", bidang: "fashion", tag: "KARIER", minutes: 5, title: "Brand fashion lestari Indonesia yang aktif merekrut", preview: "Merek lokal yang membuka peran sourcing, desain, dan storytelling.", body: mockBody("Sejumlah merek lokal kini membangun tim keberlanjutan dan membuka peran baru — dari sourcing bahan sampai bercerita soal dampak.") },
  { id: "fashion-3", bidang: "fashion", tag: "WIRAUSAHA", minutes: 7, title: "Mulai brand fashion lestari sendiri: modal awal Rp 10 juta", preview: "Langkah konkret dari ide, bahan, sampai penjualan pertama.", body: mockBody("Memulai merek fashion lestari tidak harus mahal. Dengan modal terbatas dan fokus pada satu produk, banyak perempuan memulai dari rumah.") },
  // Sampah & Sirkular
  { id: "sampah-1", bidang: "sampah", tag: "PEMULA", minutes: 4, title: "Sirkular ekonomi vs daur ulang: bukan hal yang sama", preview: "Daur ulang hanya satu bagian kecil dari ekonomi sirkular.", body: mockBody("Banyak orang mengira ekonomi sirkular sama dengan daur ulang. Padahal daur ulang hanyalah langkah terakhir dari rantai yang jauh lebih besar.") },
  { id: "sampah-2", bidang: "sampah", tag: "KARIER", minutes: 5, title: "Bank sampah modern: peran-peran yang dibutuhkan", preview: "Dari koordinator komunitas sampai analis data limbah.", body: mockBody("Bank sampah modern bukan lagi sekadar tempat menimbang. Ada peran koordinasi, edukasi, dan analisis data yang membuatnya berjalan.") },
  { id: "sampah-3", bidang: "sampah", tag: "WIRAUSAHA", minutes: 6, title: "Memulai usaha kompos rumahan: dari hobi ke pendapatan", preview: "Cara mengubah sisa dapur jadi produk bernilai.", body: mockBody("Kompos rumahan bisa berkembang dari hobi menjadi usaha kecil yang menguntungkan, terutama dengan permintaan pupuk organik yang naik.") },
  // Konservasi
  { id: "konservasi-1", bidang: "konservasi", tag: "PEMULA", minutes: 4, title: "Bedanya konservasi, restorasi, dan rewilding", preview: "Tiga pendekatan menjaga alam, dengan peran kerja yang berbeda.", body: mockBody("Konservasi, restorasi, dan rewilding sering dianggap sama, padahal masing-masing menuntut pendekatan dan keahlian yang berbeda.") },
  { id: "konservasi-2", bidang: "konservasi", tag: "KARIER", minutes: 5, title: "Bekerja di NGO konservasi: realita gaji dan tantangan", preview: "Jujur soal kompensasi, jam kerja, dan kepuasan kerja.", body: mockBody("Bekerja di NGO konservasi memberi makna besar, tapi penting jujur soal realitas gaji, lokasi kerja, dan tantangan pendanaan.") },
  { id: "konservasi-3", bidang: "konservasi", tag: "SKILL", minutes: 6, title: "GIS dan remote sensing: skill paling dicari di konservasi", preview: "Kemampuan memetakan dan memantau lahan dari data citra.", body: mockBody("Keahlian GIS dan remote sensing menjadi sangat dicari karena konservasi modern bergantung pada pemetaan dan pemantauan berbasis data.") },
];

// ============================================================
//  EXPERT SHARE (v10) — 10 science-grounded reads with pre/post efficacy test.
//  Each has the mandatory 7-section structure. ctaType ∈ peluang|diagnostic|bidang
// ============================================================
const ES_CONTENT = [
  {
    id: "RS-001", bidang: "surya", topic: "energi surya", minutes: 8,
    title: "Mengapa solar panel di Indonesia masih mahal? Analisis biaya dari IRENA 2024",
    mainSource: "IRENA Annual Report 2024",
    tldr: [
      "Biaya modul surya global turun >80% sejak 2010, tapi harga di Indonesia tetap tinggi.",
      "Penyebabnya bukan panelnya — tapi pajak impor, biaya pemasangan, dan pembiayaan.",
      "Setiap penurunan biaya membuka ribuan peran baru di rantai pasok lokal.",
    ],
    faktanya: "Biaya rata-rata listrik tenaga surya global turun lebih dari 80% sejak 2010 menurut IRENA (2024), tapi di Indonesia harga sistem terpasang masih 30–50% lebih mahal dari rata-rata kawasan. Selisihnya bukan pada harga panel, melainkan pada biaya logistik, pemasangan, perizinan, dan pembiayaan.",
    artinya: "Apa hubungannya dengan kariermu? Setiap upaya menurunkan biaya itu — dari rantai pasok lokal, instalasi, sampai pembiayaan — membutuhkan orang. Banyak perannya non-teknis: koordinasi proyek, procurement, dan dukungan pelanggan. Kamu tidak harus jadi insinyur untuk masuk.",
    misconceptions: [
      { wrong: "Panel surya mahal karena teknologinya mahal.", right: "Harga modul justru sudah sangat murah. Biaya terbesar ada di pemasangan, izin, dan pembiayaan lokal." },
      { wrong: "Kerja di surya berarti memanjat atap.", right: "Mayoritas peran ada di kantor dan koordinasi — perencanaan, procurement, penjualan, administrasi proyek." },
      { wrong: "Industri surya belum jalan di Indonesia.", right: "Pipeline proyek tumbuh tiap tahun seiring target energi terbarukan nasional." },
    ],
    sources: ["IRENA — Renewable Power Generation Costs 2024", "IESR — Indonesia Energy Transition Outlook 2024"],
    ctaType: "bidang",
  },
  {
    id: "RS-002", bidang: "surya", topic: "energi surya", minutes: 7,
    title: "Indonesia perlu 600 GW solar di 2060: peluang kerja yang sebenarnya",
    mainSource: "IESR Indonesia Energy Transition Outlook 2024",
    tldr: [
      "Skenario net-zero menempatkan surya sebagai tulang punggung listrik Indonesia 2060.",
      "Skala 600 GW butuh tenaga kerja jauh melampaui jumlah teknisi yang ada hari ini.",
      "Peluang terbesar justru di peran pendukung, bukan hanya teknik.",
    ],
    faktanya: "Studi IESR (2024) memperkirakan Indonesia membutuhkan ratusan gigawatt kapasitas surya menuju netралitas karbon 2060 — sebuah lompatan dari kapasitas terpasang saat ini yang masih di bawah 1% dari potensi. Skala sebesar itu menuntut tenaga kerja yang belum tersedia.",
    artinya: "Bagi kamu, ini berarti pasar kerja yang tumbuh selama puluhan tahun, bukan tren sesaat. Dan karena pertumbuhannya masif, kebutuhan bukan cuma teknisi: ada perencana, analis data energi, manajer proyek, dan tim komunitas. Masuk sekarang berarti tumbuh bersama industrinya.",
    artinya2: "",
    misconceptions: [
      { wrong: "Pekerjaan surya hanya untuk lulusan teknik elektro.", right: "Perencanaan, perizinan, keuangan proyek, dan community relations sama pentingnya." },
      { wrong: "Targetnya terlalu jauh, jadi belum relevan.", right: "Proyek dan pelatihan sudah berjalan sekarang untuk menyiapkan tenaga kerjanya." },
      { wrong: "Hanya kota besar yang punya peluang.", right: "Banyak proyek justru di daerah dengan potensi surya tinggi di luar Jawa." },
    ],
    sources: ["IESR — Indonesia Energy Transition Outlook 2024", "IRENA — Renewable Energy and Jobs 2024"],
    ctaType: "diagnostic",
  },
  {
    id: "RS-003", bidang: "green-finance", topic: "green finance", minutes: 8,
    title: "Green bond Indonesia tumbuh 240% dalam 3 tahun: apa artinya untuk karier finance",
    mainSource: "IESR & OJK Sustainable Finance Report 2024",
    tldr: [
      "Volume green bond Indonesia naik tajam antara 2021 dan 2024.",
      "Setiap penerbitan butuh tim untuk menilai dan melaporkan dampaknya.",
      "Background akuntansi & komunikasi lebih dicari daripada gelar lingkungan.",
    ],
    faktanya: "Green bond Indonesia tumbuh sekitar 240% antara 2021 dan 2024 — dari belasan triliun menjadi puluhan triliun rupiah (data IESR, 2024). Pertumbuhan ini menempatkan Indonesia di papan atas ASEAN untuk volume instrumen green finance.",
    artinya: "Apa hubungannya dengan karier kamu? Sederhana: setiap green bond yang diterbitkan butuh tim untuk menilai dampak lingkungan, melaporkan progres ke investor, dan memastikan dana digunakan sesuai janji. Itu pekerjaan untuk perempuan dengan background akuntansi, audit, atau komunikasi — bukan harus pakar lingkungan.",
    misconceptions: [
      { wrong: "Green Finance hanya untuk yang background lingkungan.", right: "Bidang ini lebih butuh keuangan + storytelling lingkungan. Background akuntansi/komunikasi lebih dicari." },
      { wrong: "Gaji Green Finance di Indonesia masih kecil.", right: "Range Rp 8–22 juta untuk peran junior–mid — setara atau lebih tinggi dari banking konvensional." },
      { wrong: "Pasarnya terlalu kecil untuk dijadikan karier.", right: "Volume yang tumbuh 240% dalam 3 tahun menandakan kebutuhan talenta yang naik cepat." },
    ],
    sources: ["IESR — Green Finance Indonesia 2024", "OJK — Sustainable Finance Report 2024", "Glints — Talent Trends Indonesia 2024"],
    ctaType: "peluang",
  },
  {
    id: "RS-004", bidang: "green-finance", topic: "climate risk reporting", minutes: 7,
    title: "Climate risk reporting Indonesia: kewajiban baru OJK 2025 dan dampaknya",
    mainSource: "POJK 51/POJK.03/2022 & TCFD Indonesia Roadmap",
    tldr: [
      "Lembaga keuangan kini wajib melaporkan risiko iklim secara bertahap.",
      "Aturan ini menciptakan permintaan baru untuk analis risiko iklim.",
      "Keterampilan data + pemahaman regulasi jadi kombinasi yang langka.",
    ],
    faktanya: "Lewat POJK Sustainable Finance, OJK mewajibkan lembaga jasa keuangan menyusun laporan keberlanjutan, termasuk eksposur risiko iklim, secara bertahap. Kerangka TCFD menjadi acuan utama pelaporan ini di Indonesia.",
    artinya: "Untuk kamu, kewajiban regulasi ini berarti pekerjaan. Setiap bank dan perusahaan asuransi butuh orang yang bisa menerjemahkan risiko iklim menjadi angka dan laporan. Latar aktuaria, statistik, atau analisis data adalah modal kuat untuk masuk.",
    misconceptions: [
      { wrong: "Climate risk hanya urusan tim sustainability.", right: "Ini melibatkan risk, treasury, dan pelaporan keuangan — lintas divisi." },
      { wrong: "Butuh gelar khusus iklim.", right: "Yang dicari kombinasi: kemampuan analisis data + mau belajar konteks regulasi." },
      { wrong: "Aturannya belum berlaku, jadi belum relevan.", right: "Penerapannya bertahap dan tim sudah dibentuk dari sekarang." },
    ],
    sources: ["OJK — POJK 51/POJK.03/2022", "TCFD — Indonesia Implementation Roadmap", "Bank Indonesia — Climate Risk Notes"],
    ctaType: "diagnostic",
  },
  {
    id: "RS-005", bidang: "esg", topic: "standar ESG", minutes: 8,
    title: "Standar ESG di Indonesia: GRI, SASB, dan TCFD dijelaskan tanpa jargon",
    mainSource: "GRI Standards 2021 & SASB Materiality Map",
    tldr: [
      "GRI, SASB, dan TCFD adalah tiga 'bahasa' pelaporan keberlanjutan.",
      "Masing-masing menjawab pertanyaan berbeda untuk audiens berbeda.",
      "Memahami ketiganya membuatmu langsung berguna di tim ESG.",
    ],
    faktanya: "Tiga kerangka paling sering dipakai: GRI (dampak perusahaan ke dunia), SASB (isu yang material secara finansial per industri), dan TCFD (risiko & peluang iklim). Banyak perusahaan publik Indonesia kini memadukan ketiganya dalam satu laporan keberlanjutan.",
    artinya: "Kalau kamu paham beda ketiganya, kamu langsung lebih berguna dari kebanyakan pelamar. Tim ESG sering kekurangan orang yang bisa menyusun laporan yang konsisten dengan standar — dan itu keterampilan yang bisa dipelajari dalam hitungan minggu, bukan tahun.",
    misconceptions: [
      { wrong: "GRI, SASB, TCFD itu hal yang sama.", right: "Beda fokus: dampak (GRI), materialitas finansial (SASB), risiko iklim (TCFD)." },
      { wrong: "ESG cuma soal lingkungan.", right: "Ada Social dan Governance — perlakuan pekerja sampai tata kelola perusahaan." },
      { wrong: "Harus akuntan bersertifikat.", right: "Ketelitian dan kemampuan menyusun narasi data lebih menentukan di peran pemula." },
    ],
    sources: ["GRI — Universal Standards 2021", "SASB — Materiality Map", "TCFD — Recommendations"],
    ctaType: "bidang",
  },
  {
    id: "RS-006", bidang: "esg", topic: "greenwashing", minutes: 7,
    title: "Greenwashing di Indonesia: bagaimana investor mendeteksinya",
    mainSource: "World Bank Indonesia Climate Report 2023 & KPMG ESG Survey 2024",
    tldr: [
      "Greenwashing = klaim hijau yang tidak didukung data.",
      "Investor makin jeli memeriksa bukti di balik klaim keberlanjutan.",
      "Kemampuan memverifikasi klaim jadi keterampilan yang dicari.",
    ],
    faktanya: "Survei industri (KPMG, 2024) menunjukkan investor makin sering menolak klaim keberlanjutan yang tidak bisa dibuktikan datanya. Di Indonesia, perhatian regulator dan publik terhadap greenwashing terus meningkat.",
    artinya: "Bagi kamu, ini menciptakan peran baru: orang yang bisa memeriksa apakah klaim 'hijau' sebuah perusahaan benar-benar didukung data. Latar audit, jurnalisme, atau riset sangat cocok — pekerjaannya adalah menelusuri bukti.",
    misconceptions: [
      { wrong: "Greenwashing terlalu teknis untuk dideteksi pemula.", right: "Banyak red flag justru terlihat dari konsistensi data dan klaim — keterampilan riset dasar cukup untuk mulai." },
      { wrong: "Hanya regulator yang peduli.", right: "Investor, konsumen, dan media kini ikut menuntut bukti." },
      { wrong: "Ini cuma soal reputasi.", right: "Greenwashing bisa berdampak hukum dan finansial nyata." },
    ],
    sources: ["KPMG — ESG Survey 2024", "World Bank — Indonesia Climate Country Report 2023"],
    ctaType: "diagnostic",
  },
  {
    id: "RS-007", bidang: "fashion", topic: "fashion lestari", minutes: 6,
    title: "85% pakaian Indonesia berakhir di TPA: data Bank Dunia 2023",
    mainSource: "World Bank Indonesia Waste Management Report",
    tldr: [
      "Mayoritas tekstil bekas berakhir di tempat pembuangan, bukan didaur ulang.",
      "Limbah ini sekaligus peluang ekonomi sirkular yang besar.",
      "Peran baru muncul di sourcing, daur ulang, dan desain sirkular.",
    ],
    faktanya: "Laporan Bank Dunia (2023) memperkirakan sebagian besar limbah tekstil Indonesia berakhir di TPA, bukan dipakai ulang atau didaur ulang. Padahal nilai material yang terbuang itu besar.",
    artinya: "Untuk kamu, tumpukan limbah itu adalah pasar kerja. Merek dan startup yang ingin menutup lingkaran (circular) butuh orang untuk sourcing bahan, mengelola daur ulang, dan bercerita soal dampak. Banyak yang dimulai dari latar kriya, marketing, atau operasional.",
    misconceptions: [
      { wrong: "Fashion lestari = mahal dan niche.", right: "Bedanya pada bahan dan umur pakai, bukan sekadar harga premium." },
      { wrong: "Daur ulang tekstil tidak ada pasarnya.", right: "Permintaan bahan daur ulang naik seiring tekanan keberlanjutan pada merek." },
      { wrong: "Harus jadi desainer untuk masuk.", right: "Sourcing, quality, dan brand storytelling sama dibutuhkannya." },
    ],
    sources: ["World Bank — Indonesia Waste Management Report 2023", "Ellen MacArthur Foundation — Textiles"],
    ctaType: "bidang",
  },
  {
    id: "RS-008", bidang: "sampah", topic: "bank sampah", minutes: 7,
    title: "Bank sampah di Indonesia: kenapa 40% gagal beroperasi",
    mainSource: "KLHK Bank Sampah Report 2023",
    tldr: [
      "Banyak bank sampah berhenti beroperasi setelah masa awal.",
      "Penyebab utamanya manajemen dan model bisnis, bukan kurang niat.",
      "Di situlah peran profesional pengelolaan dibutuhkan.",
    ],
    faktanya: "Data KLHK (2023) menunjukkan sebagian besar bank sampah menghadapi kendala keberlanjutan operasional — termasuk pencatatan, rantai jual, dan manajemen relawan. Sebagian berhenti beroperasi dalam beberapa tahun pertama.",
    artinya: "Justru di kegagalan ini ada pekerjaan. Bank sampah modern butuh koordinator, pencatat data, dan penghubung pasar agar berkelanjutan. Latar manajemen komunitas atau operasional sangat berguna di sini.",
    misconceptions: [
      { wrong: "Bank sampah itu kegiatan sukarela, bukan karier.", right: "Versi modern butuh peran profesional bergaji untuk berkelanjutan." },
      { wrong: "Kerja sampah itu kotor dan rendah.", right: "Banyak perannya soal data, sistem, dan kemitraan pasar." },
      { wrong: "Tidak ada nilai ekonominya.", right: "Material terpilah punya nilai jual; tantangannya manajemen, bukan permintaan." },
    ],
    sources: ["KLHK — Bank Sampah Report 2023", "Kementerian PUPR — Waste Statistics"],
    ctaType: "bidang",
  },
  {
    id: "RS-009", bidang: "konservasi", topic: "deforestasi", minutes: 7,
    title: "Deforestasi Indonesia turun 75%: realita di balik angka",
    mainSource: "KLHK Deforestation Statistics & WRI Indonesia 2024",
    tldr: [
      "Laju deforestasi Indonesia turun signifikan dalam beberapa tahun terakhir.",
      "Penurunan ini hasil kerja pemantauan, restorasi, dan kebijakan.",
      "Mempertahankannya butuh tenaga kerja konservasi yang terus tumbuh.",
    ],
    faktanya: "Data KLHK dan WRI (2024) mencatat penurunan laju deforestasi Indonesia yang tajam dibanding dekade sebelumnya. Tapi angka ini rapuh — bergantung pada pemantauan dan pendanaan yang konsisten.",
    artinya: "Untuk kamu, mempertahankan angka ini adalah pekerjaan jangka panjang: pemantauan lahan, restorasi, edukasi, dan penggalangan dana. Banyak peran cocok untuk latar komunikasi, data, atau kerja komunitas — tidak harus ahli biologi.",
    misconceptions: [
      { wrong: "Konservasi cuma untuk ahli biologi.", right: "Komunikasi, GIS, fundraising, dan manajemen program sama dibutuhkannya." },
      { wrong: "Kalau deforestasi turun, pekerjaannya selesai.", right: "Mempertahankan tren butuh kerja terus-menerus dan tenaga baru." },
      { wrong: "Gaji konservasi pasti kecil.", right: "Bervariasi; peran program dan teknis di lembaga besar kompetitif." },
    ],
    sources: ["KLHK — Deforestation Statistics 2024", "WRI Indonesia — Forest Watch 2024"],
    ctaType: "bidang",
  },
  {
    id: "RS-010", bidang: "cross", topic: "just transition", minutes: 9,
    title: "Just Transition: bagaimana 4 juta pekerja tambang Indonesia akan pindah ke green jobs",
    mainSource: "ILO Indonesia Just Transition Report & BAPPENAS Green Economy Roadmap",
    tldr: [
      "Transisi energi menggeser jutaan pekerjaan dari sektor fosil.",
      "Just Transition memastikan perpindahan ini adil dan terencana.",
      "Pelatihan ulang membuka pintu bagi perempuan untuk masuk lebih awal.",
    ],
    faktanya: "Laporan ILO Indonesia dan peta jalan ekonomi hijau BAPPENAS menyoroti perlunya menyiapkan jutaan pekerja sektor fosil untuk pekerjaan hijau. Kuncinya: pelatihan ulang dan jalur masuk yang adil, termasuk untuk perempuan yang selama ini terpinggirkan.",
    artinya: "Untuk kamu, 'just transition' berarti program pelatihan dan jalur masuk yang sengaja dibuka — sering didanai. Ini momen langka di mana pengalaman dari sektor lain dihargai, dan perempuan didorong untuk ikut. Masuk lebih awal berarti pilihan lebih banyak.",
    misconceptions: [
      { wrong: "Transisi ini hanya soal teknologi.", right: "Inti Just Transition adalah manusia: pelatihan ulang, perlindungan sosial, jalur kerja baru." },
      { wrong: "Hanya eks-pekerja tambang yang relevan.", right: "Program transisi membuka jalur bagi pendatang baru, termasuk perempuan." },
      { wrong: "Perpindahan karier butuh mulai dari nol.", right: "Banyak keterampilan lama (operasional, K3, administrasi) bisa dialihkan." },
    ],
    sources: ["ILO Indonesia — Just Transition Report", "BAPPENAS — Green Economy Roadmap", "IESR — Just Transition Notes"],
    ctaType: "diagnostic",
  },
];

// Internal Content-Efficacy dashboard mock rows (6 🟢, 3 🟡, 1 🔴).
function efficacyStatus(deltaFam, interestUp) {
  if (deltaFam < 0.5 || interestUp < 40) return "red";
  if (deltaFam >= 1.5 && interestUp >= 60) return "green";
  return "yellow";
}
const EFFICACY_ROWS = [
  { id: "RS-001", bidang: "surya",         short: "Solar panel mahal",        reads: 47, completed: 32, deltaFam: 2.1, interestUp: 74 },
  { id: "RS-002", bidang: "surya",         short: "Solar 600 GW 2060",        reads: 39, completed: 21, deltaFam: 1.4, interestUp: 56 },
  { id: "RS-003", bidang: "green-finance", short: "Green bond +240%",         reads: 52, completed: 41, deltaFam: 2.3, interestUp: 82 },
  { id: "RS-004", bidang: "green-finance", short: "Climate risk OJK 2025",    reads: 44, completed: 30, deltaFam: 1.8, interestUp: 67 },
  { id: "RS-005", bidang: "esg",           short: "GRI/SASB/TCFD",            reads: 36, completed: 22, deltaFam: 1.6, interestUp: 64 },
  { id: "RS-006", bidang: "esg",           short: "Greenwashing",             reads: 28, completed: 14, deltaFam: 0.9, interestUp: 48 },
  { id: "RS-007", bidang: "fashion",       short: "85% pakaian ke TPA",       reads: 33, completed: 19, deltaFam: 1.7, interestUp: 71 },
  { id: "RS-008", bidang: "sampah",        short: "Bank sampah gagal",        reads: 22, completed: 9,  deltaFam: 0.4, interestUp: 38 },
  { id: "RS-009", bidang: "konservasi",    short: "Deforestasi turun 75%",    reads: 31, completed: 18, deltaFam: 1.5, interestUp: 62 },
  { id: "RS-010", bidang: "cross",         short: "Just Transition",          reads: 26, completed: 13, deltaFam: 1.2, interestUp: 55 },
].map(r => ({ ...r, completedPct: Math.round(r.completed / r.reads * 100), status: efficacyStatus(r.deltaFam, r.interestUp) }));

const EFFICACY_SUMMARY = { totalResponses: 247, avgDelta: 1.8, interestUpPct: 68, articlesTested: 10 };

Object.assign(window, {
  STORIES, DIAGNOSTIC, PATHWAYS, pickPathway,
  JOBS, COURSES, FILTERS, FUNNEL, BIDANG, ARTICLES, ARTICLE_TAGS,
  ES_CONTENT, EFFICACY_ROWS, EFFICACY_SUMMARY, efficacyStatus,
  PROFILE_DEFAULT, TIERS, tierById, tierIndex, tierHasCap, tierForCap,
  COMPARISON, PERSONAS,
  MATCHES, SCORE_DIMS, MENTORS, MENTOR_SLOTS, OUTCOMES, ASSIST_PROMPTS,
  STRINGS_EN, STORIES_EN, DIAGNOSTIC_EN, PATHWAYS_EN,
  VALUE_STREAM, LEVERS, streamKpis,
  EXPERTS,
});

// ============================================================
//  LITMUS-TEST SURVEY — data for the 3 survey touchpoints, the full
//  survey page (N15) and the results dashboard (N16). Bilingual via
//  {id, en} fields resolved with trL(field, lang).
// ============================================================

// ---------- Apps Script wiring (live endpoint) ----------
// Fire-and-forget POST to the Srijau Google Apps Script. mode:"no-cors" +
// text/plain are REQUIRED by the Apps Script Web App contract — do not change.
const SURVEY_ENDPOINT = "https://script.google.com/macros/s/AKfycbxlGLqCC9-dAx-WKR6KBaoEjiiF_Kh_5C0925fmj7t9f4fS7mX0PbxDZ_DkLHGSM36n/exec";

const SESSION_ID = "srj_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now();

async function kirimSurvei(payload) {
  try {
    await fetch(SURVEY_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
        session_id: SESSION_ID,
        user_agent: navigator.userAgent,
      }),
    });
    return { success: true };
  } catch (error) {
    console.error("Gagal kirim survei:", error);
    return { success: false };
  }
}

// v10 — Content Efficacy Lab wiring. Same endpoint + no-cors contract, but
// targets the ContentEfficacyTest sheet. Fire-and-forget.
async function kirimEfficacy(payload) {
  try {
    await fetch(SURVEY_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        sheet: "ContentEfficacyTest",
        ...payload,
        timestamp: new Date().toISOString(),
        session_id: SESSION_ID,
        user_agent: navigator.userAgent,
      }),
    });
    return { success: true };
  } catch (error) {
    console.error("Gagal kirim efficacy:", error);
    return { success: false };
  }
}

// The raffle reward strip — used at the head of the full survey (N15). The new
// reward model: a Rp 150rb pool split randomly + a 3-winner raffle up to Rp 50rb.
const REWARD_STRIP = {
  title: { id: "🎁 Imbalan untuk responden beruntung", en: "🎁 Rewards for lucky respondents" },
  lines: [
    { id: "Rp 150.000 dibagikan acak ke beberapa responden terpilih", en: "Rp 150,000 split randomly among selected respondents" },
    { id: "Undian 3 pemenang dapat hadiah hingga Rp 50.000/orang", en: "Raffle: 3 winners get up to Rp 50,000 each" },
    { id: "Diumumkan via WhatsApp dalam 7 hari kerja", en: "Announced via WhatsApp within 7 business days" },
  ],
};

// The quick 2-question sheet (Touchpoint A & B).
const SURVEY_SHEET = {
  headline: { id: "Sebentar, bantu kami 30 detik?", en: "Got 30 seconds to help us?" },
  sub: { id: "Ikut undian hadiah sekaligus.", en: "Join the prize raffle while you're at it." },
  emoji: ["😕", "😐", "🙂", "😊", "🤩"],
  q1: { id: "Bagaimana pengalamanmu di Srijau sejauh ini?", en: "How has your Srijau experience been so far?" },
  q2: {
    label: { id: "Ada satu hal yang ingin kamu lihat berbeda? (opsional)", en: "One thing you'd want done differently? (optional)" },
    placeholder: { id: "Tulis singkat — atau lewati", en: "Write briefly — or skip" },
  },
};

// The full survey (N15) — EXACTLY 16 questions from the Srijau Google Form,
// split into 2 sections. Grain progress shows Bagian 1/2 & 2/2.
const SURVEY_SECTIONS = [
  {
    title: { id: "Tentang kamu", en: "About you" },
    sub: { id: "Kami kenalan dulu yuk.", en: "Let's get to know you first." },
    questions: [
      { key: "nama", type: "shorttext", q: { id: "Nama", en: "Name" },
        placeholder: { id: "Nama panggilan kamu", en: "Your nickname" } },
      { key: "wa", type: "shorttext", q: { id: "No WhatsApp", en: "WhatsApp number" },
        placeholder: { id: "628xxx (format internasional)", en: "628xxx (international format)" },
        caption: { id: "Untuk pengumuman pemenang undian. Tidak akan kami pakai untuk hal lain.", en: "For raffle-winner announcements only. We won't use it for anything else." } },
      { key: "lokasi", type: "shorttext", q: { id: "Lokasi", en: "Location" },
        placeholder: { id: "Kota / kabupaten / provinsi", en: "City / regency / province" } },
      { key: "gender", type: "choice", optional: true, q: { id: "Gender (opsional)", en: "Gender (optional)" },
        options: [{ id: "Laki-laki", en: "Male" }, { id: "Perempuan", en: "Female" }, { id: "Lainnya / prefer not to say", en: "Other / prefer not to say" }] },
      { key: "umur", type: "choice", q: { id: "Umur", en: "Age" },
        options: ["<18", "18–24", "25–34", "35–44", "45–54", "≥55"] },
      { key: "pekerjaan", type: "choice", q: { id: "Pekerjaan / Aktivitas", en: "Occupation / activity" },
        options: [{ id: "Pelajar / Mahasiswa", en: "Student / college" }, { id: "Pekerja kantoran", en: "Office worker" }, { id: "Wirausaha", en: "Entrepreneur" }, { id: "Freelancer", en: "Freelancer" }, { id: "Ibu rumah tangga", en: "Homemaker" }, { id: "Lainnya", en: "Other" }] },
    ],
  },
  {
    title: { id: "Pengalaman kamu akses Srijau", en: "Your experience accessing Srijau" },
    sub: { id: "Sekarang cerita pengalamanmu pakai Srijau.", en: "Now tell us about using Srijau." },
    questions: [
      { key: "tahuDari", type: "choice", q: { id: "Kamu pertama kali tahu Srijau dari mana?", en: "How did you first hear about Srijau?" },
        options: [{ id: "Teman / Word of mouth", en: "Friend / word of mouth" }, { id: "Media sosial", en: "Social media" }, { id: "Website", en: "Website" }, { id: "Komunitas / kampus", en: "Community / campus" }, { id: "Lainnya", en: "Other" }] },
      { key: "perangkat", type: "choice", q: { id: "Kamu pakai Srijau lewat perangkat apa?", en: "What device do you use Srijau on?" },
        options: [{ id: "HP", en: "Phone" }, { id: "Laptop / desktop", en: "Laptop / desktop" }, { id: "Tablet", en: "Tablet" }] },
      { key: "kemudahanLogin", type: "scale", q: { id: "Seberapa mudah proses masuk / daftar akun?", en: "How easy was signing in / registering?" },
        low: { id: "Sangat sulit", en: "Very hard" }, high: { id: "Sangat mudah", en: "Very easy" } },
      { key: "menitAkses", type: "shorttext", q: { id: "Kamu butuh berapa menit sampai berhasil akses pertama kali?", en: "How many minutes until your first successful access?" },
        placeholder: { id: "Misal: 2, atau 'kurang dari 1 menit'", en: "e.g. 2, or 'less than 1 minute'" } },
      { key: "kecepatanSitus", type: "scale", q: { id: "Seberapa cepat situs / aplikasinya terasa?", en: "How fast does the site / app feel?" },
        low: { id: "Sangat lambat", en: "Very slow" }, high: { id: "Sangat cepat", en: "Very fast" } },
      { key: "hematWaktu", type: "scale", q: { id: "Srijau membantu kamu menghemat waktu / tenaga dibanding cara sebelumnya?", en: "Does Srijau save you time / effort vs your old way?" },
        low: { id: "Tidak membantu", en: "Not helpful" }, high: { id: "Sangat membantu", en: "Very helpful" } },
      { key: "fiturPaling", type: "choice", q: { id: "Fitur mana yang paling kamu pakai?", en: "Which feature do you use most?" },
        options: [{ id: "Cari lowongan", en: "Job search" }, { id: "Baca insight", en: "Read insights" }, { id: "Fitur edukasi", en: "Education" }, { id: "Komunitas", en: "Community" }, { id: "Lainnya", en: "Other" }] },
      { key: "fiturMandek", type: "text", optional: true, q: { id: "Ada fitur yang bikin kamu mandek karena bingung atau terlalu banyak step? (opsional)", en: "Any feature that stalled you — confusing or too many steps? (optional)" },
        placeholder: { id: "Kalau ada, sebutkan singkat. Boleh dikosongkan.", en: "If any, name it briefly. Can be left blank." } },
      { key: "prioritasPerbaikan", type: "choice", q: { id: "Menurut kamu, prioritas perbaikan Srijau paling urgent apa?", en: "What's the most urgent fix for Srijau?" },
        options: [{ id: "Speed / performa", en: "Speed / performance" }, { id: "UX / layout", en: "UX / layout" }, { id: "Akses / login", en: "Access / login" }, { id: "Konten", en: "Content" }, { id: "Support", en: "Support" }, { id: "Lainnya", en: "Other" }] },
      { key: "harapanMingguIni", type: "text", optional: true, q: { id: "Kalau Srijau bisa memperbaiki 1 hal minggu ini, kamu berharap apa? (opsional)", en: "If Srijau could fix 1 thing this week, what would you hope for? (optional)" },
        placeholder: { id: "Tulis bebas. Kalimat pendek juga oke.", en: "Write freely. A short sentence is fine." } },
    ],
  },
];

// Results dashboard (N16) — all mock numbers from the spec.
const SURVEY_RESULTS = {
  stats: [
    { label: { id: "Total responden", en: "Total respondents" }, value: "142", note: { id: "litmus test", en: "litmus test" } },
    { label: { id: "RR Post-Pathway", en: "Post-Pathway RR" }, value: "18%", note: { id: "target ≥15%", en: "target ≥15%" } },
    { label: { id: "NPS", en: "NPS" }, value: "+34", note: { id: "sehat utk produk baru", en: "healthy for a new product" } },
    { label: { id: "Mau bayar", en: "Willing to pay" }, value: "41%", note: { id: "dari responden", en: "of respondents" } },
  ],
  funnel: [
    { point: { id: "Post-Pathway sheet", en: "Post-Pathway sheet" }, n: 88 },
    { point: { id: "Tombol mengambang", en: "Floating button" }, n: 31 },
    { point: { id: "Exit-intent + footer", en: "Exit-intent + footer" }, n: 23 },
  ],
  themes: [
    { t: { id: "Mentor terasa mahal jika belum tahu hasil", en: "Mentoring feels expensive before seeing results" }, n: 22 },
    { t: { id: "Saya butuh lebih banyak cerita ibu kembali bekerja", en: "I want more stories of mothers returning to work" }, n: 18 },
    { t: { id: "Filter remote sangat membantu", en: "The remote filter is very helpful" }, n: 15 },
  ],
  tierDist: [
    { name: "Pemula", en: "Starter", pct: 38 },
    { name: "Akselerasi", en: "Accelerate", pct: 27 },
    { name: "Gratis", en: "Free", pct: 22 },
    { name: "Profesional", en: "Pro", pct: 13 },
  ],
  perPersona: [
    { name: "Gratis", n: 44, nps: 41, pay: 33, tier: "Gratis" },
    { name: "Pemula", n: 38, nps: 38, pay: 52, tier: "Pemula" },
    { name: "Akselerasi", n: 34, nps: 29, pay: 44, tier: "Akselerasi" },
    { name: "Professional", n: 26, nps: 27, pay: 38, tier: "Profesional" },
  ],
};

Object.assign(window, {
  SURVEY_SHEET, SURVEY_SECTIONS, SURVEY_RESULTS, REWARD_STRIP,
  SURVEY_ENDPOINT, SESSION_ID, kirimSurvei, kirimEfficacy,
});
