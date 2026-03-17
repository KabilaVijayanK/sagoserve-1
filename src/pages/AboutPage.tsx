import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Gavel, Megaphone, Warehouse, HandCoins, FlaskConical,
  MapPin, Building2, CheckCircle2, Play, ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";

/* ─────────────────────────── CONSTANTS ─────────────────────────── */
const BLUE = "#5f9bf5";

/* ─────────────────────────── DATA ─────────────────────────── */
const aboutPoints = [
  "The Salem Starch and Sago Manufacturers' Service Industrial Co-operative Society Ltd.(SAGOSERVE) is the only Industrial Cooperative Society for marketing of Sago and Starch in India.",
  "The Salem Starch and Sago Manufacturers' Service Industrial Co-operative Society Ltd. started in the year 1981 to eliminate the middlemen from the scene of trade and to ensure better prices for the tapioca finished products and to provide warehousing, credit and marketing facility to the Sago and Starch manufacturers.",
  "Kerala ranks first in cultivation and production, but Tamil Nadu stands first in respect of processing of Tapioca into Sago meeting about 80% of country's demand for Sago. There are about 400 Sago industries in the small scale sector in the State. The estimated total area under Tapioca cultivation in Tamil Nadu is 85,000 hectares. The Salem region offers good raw material, cheap labour and good sunshine for a longer period of the day throughout the year, helping manufacturers to produce more Tapioca based products.",
  "Tapioca popularly known as Cassava (Botanical Name: Manihot esculenta Crantz) is a tropical tuber crop cultivated in large areas in different parts of the world and has been an important staple food crop and industrial crop in Asia, Africa and Latin America. Tapioca is known to be a very drought-tolerant and water-efficient crop. India acquires significance in the global cassava scenario due to its highest productivity in the world (27.92 MT per Hectare). Similarly within India, Tamil Nadu prides itself in having the highest productivity of 38 tons per hectare. Also 90 per cent of the Sago produced in India is from Tamil Nadu prepared by milling of Tapioca roots.",
];

const visionPoints = [
  "To be India's most trusted co-operative organization for marketing of sago and starch products.",
  "To empower tapioca-based industries through transparent, fair and efficient trade practices.",
  "To ensure sustainable growth for manufacturers, farmers and allied stakeholders.",
  "To promote quality, safety and standardization in sago and starch production.",
  "To strengthen the co-operative movement and contribute to rural economic development.",
];

const missionPoints = [
  "To eliminate middlemen and ensure fair price realization for member-manufacturers.",
  "To provide direct market access through e-auction, marketing and export facilitation.",
  "To support members with warehousing, laboratory testing and credit facilities.",
  "To improve productivity and quality through technology and market intelligence.",
  "To work with integrity, transparency and co-operation for collective growth.",
];

const timelineItems = [
  { icon: "🌱", era: "Before 1947",   label: "Pre-Independence Era",    desc: "Tapioca (cassava) was introduced to India by the Portuguese in the 17th century, and Salem later became a key region for its cultivation. During World War I, when sago imports from Southeast Asia were disrupted, small-scale producers in Salem began India's first tapioca sago industry." },
  { icon: "🏭", era: "1950s – 1960s", label: "Rise of the Industry",    desc: "Salem emerged as the 'land of Sago,' with hundreds of small manufacturers as demand for starch and sago grew rapidly in the food and textile industries. To support sago producers and organize marketing, the Government of Tamil Nadu recognized the need to establish a cooperative society." },
  { icon: "🤝", era: "1961",          label: "Formation of SAGOSERVE",  desc: "Established under the Tamil Nadu Co-operative Societies Act, 1961, with the objective of strengthening the sago and starch industry through fair pricing, organized marketing, and quality assurance." },
  { icon: "📈", era: "1970s – 1990s", label: "Expansion & Recognition", desc: "Membership grew to include hundreds of manufacturers, making Salem the largest tapioca starch and sago hub in India. SAGOSERVE developed strong warehousing and marketing systems, and Salem sago gained recognition across the country as a trusted brand." },
  { icon: "💻", era: "2000s",         label: "Modernization Era",       desc: "The introduction of e-auction system enabled transparent pricing and nationwide participation. Infrastructure was upgraded with modern warehousing, logistics, and IT systems, strengthening SAGOSERVE's financial position." },
  { icon: "🔬", era: "2010s",         label: "Scientific Edge",         desc: "A dedicated testing laboratory with modern equipment was established to ensure quality standards. In 2018, the laboratory achieved NABL accreditation, enabling globally recognized quality assurance." },
  { icon: "🌐", era: "2020s",         label: "Global Outlook",          desc: "SAGOSERVE aligned its operations with GI, APEDA, and EU standards to support exports. It adopted advanced instruments such as ICP-MS and Protein Analyser to meet international food safety requirements." },
];

const services = [
  { icon: Gavel,        title: "E-Auction",           points: ["Transparency", "Competitive Nature", "Making available the right price"] },
  { icon: Megaphone,    title: "Marketing",           points: ["Direct wholesale marketing of sago and starch products"] },
  { icon: Warehouse,    title: "Warehouse",           points: ["Own warehouse – 10", "Private warehouse – 6"] },
  { icon: HandCoins,    title: "Loan",                points: ["Advance Payment to members"] },
  { icon: FlaskConical, title: "NABL Accredited Lab", points: ["Sago – 11 Parameters (As per FSSAI)", "Starch – 3 Parameters"] },
];

const certifications = [
  { icon: "🌍", title: "Geographical Indication (GI)", subtitle: "Salem Sago (Javvarusi)",      desc: "Registered on 31.03.2023 recognizing authenticity of Salem Sago.",    span: 2 },
  { icon: "®",  title: "Trademark Registration",       subtitle: "SAGOSERVE SAGO",              desc: "Registered on 20.12.2024 ensuring brand protection.",                span: 2 },
  { icon: "🧪", title: "NABL Accreditation",           subtitle: "ISO/IEC 17025:2017",          desc: "Accredited on 30.08.2018 confirming testing standards.",             span: 2 },
  { icon: "📦", title: "APEDA Registration",           subtitle: "RCMC/APEDA/18441/2025–2026", desc: "Authorised for export participation.",                               span: 3 },
  { icon: "🌐", title: "Importer–Exporter Code",       subtitle: "AAAAS2151B",                  desc: "Authorising SAGOSERVE for international trade.",                     span: 3 },
];

const districts = [
  { name: "Salem",           count: 196 },
  { name: "Namakkal",        count: 127 },
  { name: "Dharmapuri",      count: 20  },
  { name: "Kallakurichi",    count: 7   },
  { name: "Villupuram",      count: 3   },
  { name: "Erode",           count: 3   },
  { name: "Perambalur",      count: 3   },
  { name: "Trichy",          count: 1   },
  { name: "Thiruvannamalai", count: 1   },
];

const honourData = [
  { name: "Thiru.N.Natarajan",                 from: "18-06-81", to: "30-04-84" },
  { name: "Thiru.C.Subramanian",               from: "01-05-84", to: "31-05-85" },
  { name: "Thiru.N.Chandrasekaran",            from: "01-06-85", to: "30-06-90" },
  { name: "Thiru.K.Ramasamy",                  from: "01-07-90", to: "31-12-95" },
  { name: "Tmt.R.KEERTHY PRIYADHARSHINI, DRO", from: "19-07-24", to: "PRESENT"  },
];

/* ─────────────────────────── HELPERS ─────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
});

function CountUp({ target }: { target: number }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const step = Math.ceil(target / 45);
    const id = setInterval(() => {
      n = Math.min(n + step, target);
      setVal(n);
      if (n >= target) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [inView, target]);
  return <span ref={ref}>{val}</span>;
}

function BadgePill({ label }: { label: string }) {
  return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid #d4dced", borderRadius:999, padding:"5px 18px 5px 12px", marginBottom:24 }}>
      <span style={{ width:7, height:7, borderRadius:"50%", background:BLUE, display:"block", flexShrink:0 }} />
      <span style={{ fontSize:11, fontWeight:700, color:"#555", letterSpacing:"0.18em", textTransform:"uppercase" as const }}>{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════ */
export default function Index() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [activeCert, setActiveCert] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const certs = [
    {
      num: "01",
      title: "Geographical Indication (GI)",
      image: "/abt1.png",
      desc: "Salem Sago (Javvarusi) registered on 31.03.2023, recognizing the unique origin and authenticity of Salem sago.",
    },
    {
      num: "02",
      title: "Trademark Registration",
      image: "/abt2.png",
      desc: "SAGOSERVE SAGO Chemical Free Sago, ensuring legal brand protection and product authenticity on 20.12.2024.",
    },
    {
      num: "03",
      title: "NABL Accreditation",
      image: "/abt3.png",
      desc: "SAGOSERVE Testing Laboratory obtained NABL (National Accreditation Board for Testing and Calibration Laboratories) certification on 30th August 2018, confirming compliance with national testing standards.",
    },
    {
      num: "04",
      title: "APEDA Registration",
      image: "/abt4.png",
      desc: "Registered under RCMC/APEDA/18441/2025–2026, enabling participation in domestic and export markets for processed food products.",
    },
    {
      num: "05",
      title: "Importer–Exporter Code (IEC)",
      image: "/abt5.png",
      desc: "AAAAS2151B, authorizing SAGOSERVE to undertake export and import activities in accordance with Government of India regulations.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Outfit:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'Outfit',sans-serif; }
        .serif { font-family:'DM Serif Display',serif !important; }

        /* marquee */
        @keyframes marquee-x { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .mq-inner { display:flex; width:max-content; animation:marquee-x 36s linear infinite; }
        .mq-inner:hover { animation-play-state:paused; }

        /* hover states */
        .dist-row:hover   { background:#eef3ff; }
        .honour-row:hover { background:rgba(95,155,245,0.07); }
        .cert-card  { transition:transform .35s,box-shadow .35s; }
        .cert-card:hover  { transform:translateY(-6px); box-shadow:0 18px 52px rgba(95,155,245,0.18); }
        .svc-card   { transition:border-color .35s,box-shadow .35s,transform .35s; }
        .svc-card:hover   { border-color:${BLUE} !important; box-shadow:0 0 40px rgba(95,155,245,0.28); transform:translateY(-4px); }

        /* timeline connector line */
        .tl-wrap { position:relative; }
        .tl-wrap::before {
          content:''; position:absolute; top:22px; left:0; right:0; height:2px;
          background:linear-gradient(90deg,${BLUE}30,${BLUE},${BLUE}30);
        }

        @media(max-width:900px){
          .about-grid  { grid-template-columns:1fr !important; }
          .vm-grid     { grid-template-columns:1fr !important; }
          .lab-grid    { grid-template-columns:1fr !important; }
          .dist-grid   { grid-template-columns:1fr !important; }
          .cert-grid   { grid-template-columns:1fr 1fr !important; }
          .tl-wrap::before { display:none; }
          .tl-items    { flex-direction:column !important; gap:24px !important; padding-bottom:0 !important; }
          .tl-dot      { top:0 !important; }
        }
        @media(max-width:580px){
          .cert-grid { grid-template-columns:1fr !important; }
        }
      `}</style>

      <div style={{ fontFamily:"'Outfit',sans-serif", color:"#1a1a2e", overflowX:"hidden", background:"#fff" }}>

        {/* ══════════ NAVBAR ══════════ */}
        <Navbar />

        {/* ══════════════════════════════════════════════════════
            HERO BANNER — antra style: compact, centred title + breadcrumb
        ══════════════════════════════════════════════════════ */}
        <section style={{ position:"relative", height:"clamp(260px,35vw,440px)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
          <img
            src="/abt hero.jpg"
            alt=""
            style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }}
          />
          {/* dark overlay — same depth as antra reference */}
          <div style={{ position:"absolute", inset:0, background:"rgba(18,22,30,0.60)" }} />

          <div style={{ position:"relative", zIndex:2, textAlign:"center", padding:"0 24px" }}>
            <motion.h1
              className="serif"
              initial={{ opacity:0, y:26 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:0.82, ease:[0.22,1,0.36,1] }}
              style={{ fontSize:"clamp(40px,6.5vw,90px)", fontWeight:700, color:"#fff", lineHeight:1.06, marginBottom:20 }}
            >
              About Us
            </motion.h1>

            <motion.div
              initial={{ opacity:0, y:14 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:0.32, duration:0.62 }}
              style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}
            >
              <span style={{ color:"rgba(255,255,255,0.72)", fontSize:13, fontWeight:600, letterSpacing:"0.2em", textTransform:"uppercase" }}>Salem Starch and Sago Manufacturers' Service Industrial Co-operative Society Ltd</span>
   
            </motion.div>
          </div>
        </section>

       {/* ══════════════════════════════════════════════════════
    ABOUT US SECTION — exact replica
══════════════════════════════════════════════════════ */}
<section style={{
  padding: "56px 0 48px",
  background: "#f0f0eb",
  fontFamily: "'Outfit', sans-serif",
}}>
  <style>{`
    @keyframes au-bar  { from{transform:scaleY(0)} to{transform:scaleY(1)} }
    @keyframes au-glow { 0%,100%{text-shadow:none} 50%{text-shadow:0 0 40px rgba(95,155,245,0.45)} }
    .au-vbar {
      width: 3px; flex-shrink: 0; align-self: stretch;
      background: #5f9bf5; border-radius: 2px;
      transform-origin: top;
      animation: au-bar 1s cubic-bezier(0.22,1,0.36,1) 0.4s both;
    }
    .au-big-num {
      font-family: 'DM Serif Display', serif;
      font-size: clamp(96px, 11vw, 130px);
      font-weight: 700; color: #5f9bf5;
      line-height: 1; letter-spacing: -4px;
      animation: au-glow 3s ease-in-out infinite;
    }
    .au-photo {
      width: 100%; height: 100%;
      object-fit: cover; display: block;
      transition: transform 0.55s ease;
    }
    .au-photo-wrap {
      overflow: hidden;
      transition: box-shadow 0.4s, transform 0.4s;
    }
    .au-photo-wrap:hover { transform: translateY(-4px); }
    .au-photo-wrap:hover .au-photo { transform: scale(1.04); }
    .au-row {
      display: flex; gap: 14px; align-items: flex-start;
      padding: 16px 0; border-bottom: 1px solid #d2d2ca;
    }
    .au-row:last-child { border-bottom: none; }
    @media(max-width:860px){
      .au-top { grid-template-columns: 1fr !important; }
    }
    @media(max-width:560px){
      .au-top { grid-template-columns: 1fr !important; }
    }
  `}</style>

  <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px" }}>

    {/* ── BADGE ── */}
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ marginBottom: 10 }}
    >
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        border: "1.5px solid #999", borderRadius: 999,
        padding: "5px 16px 5px 11px",
        fontFamily: "'Outfit', sans-serif",
      }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#1a1a2e", display: "block", flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.18em", textTransform: "uppercase" as const }}>
          ABOUT US
        </span>
      </span>
    </motion.div>

    {/* ── SHORT RULE ── */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: 1, background: "#bbb", maxWidth: 380, marginBottom: 32, transformOrigin: "left" }}
    />

    {/* ══════════════════════════════════════════════════
        TOP GRID
        ┌──────────────────┬──────────────┬──────────────┐
        │ Heading (top)    │              │  Sign img    │
        │ 61 stat (bottom) │ Building img │  (top-right) │
        └──────────────────┴──────────────┴──────────────┘
        col widths: ~38%   ~28%           ~34%
    ════════════════════════════════════════════════════ */}
    <div
      className="au-top"
      style={{
        display: "grid",
        gridTemplateColumns: "38% 28% 34%",
        gap: 24,
        alignItems: "end",   /* aligns bottom edges — 61 and images base-line up */
        marginBottom: 48,
      }}
    >

      {/* ── COL 1: Heading (top) + 61 stat (bottom) ── */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(22px, 2.8vw, 36px)",
            fontWeight: 700,
            lineHeight: 1.28,
            color: "#1a1a2e",
            margin: "0 0 28px 0",
          }}
        >
          Empowering the{" "}
          <span style={{ color: "#5f9bf5" }}>Tapioca Sago &amp; Starch Industry </span>
         Since 1981
        </motion.h2>

        {/* 61 STAT */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", alignItems: "flex-start", gap: 16 }}
        >
          <div className="" />
          <div className="au-big-num">
            <CountUp target={61} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", lineHeight: 1.4, marginTop: 110 }}>
            Years of<br />Experience
          </div>
        </motion.div>

      </div>

      {/* ── COL 2: Building photo — smaller, centered, big round corners ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.78, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: "flex", justifyContent: "center", alignItems: "flex-end" }}
      >
        <div
          className="au-photo-wrap"
          style={{
            width: "92%",
            height: 240,
            borderRadius: 26,
            boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
          }}
        >
          <img className="au-photo" src="/Photos/Image 2.JPG" alt="SAGOSERVE building" />
        </div>
      </motion.div>

      {/* ── COL 3: Sign photo — full width, top-aligned, rectangular ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.78, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ alignSelf: "start" }}  /* sign image is top-aligned, taller */
      >
        <div
          className="au-photo-wrap"
          style={{
            width: "100%",
            height: 295,
            borderRadius: 16,
            boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
          }}
        >
          <img className="au-photo" src="/abt1.jpg" alt="SAGOSERVE sign board" />
        </div>
      </motion.div>

    </div>

    {/* ── FULL-WIDTH DIVIDER ── */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: 1, background: "#c5c5bc", marginBottom: 0, transformOrigin: "left" }}
    />

    {/* ── BULLET LIST ── full-width justified, line-separated ── */}
    <div>
      {aboutPoints.map((pt, i) => (
        <motion.div
          key={i}
          className="au-row"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 + i * 0.1, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 + i * 0.1, type: "spring", stiffness: 260, damping: 18 }}
            style={{ flexShrink: 0, marginTop: 3 }}
          >
            <CheckCircle2 size={18} color="#5f9bf5" />
          </motion.div>
          <p style={{ fontSize: 14, lineHeight: 1.78, color: "#333", textAlign: "justify", margin: 0 }}>
            {pt}
          </p>
        </motion.div>
      ))}
    </div>

  </div>
</section>
{/* ══════════════════════════════════════════════════════
    2. Vision & Mission + Video — mobile responsive
══════════════════════════════════════════════════════ */}
<section style={{ padding: "96px 0", background: "#f0f0ec" }}>
  <style>{`
    /* ── Vision/Mission header collapse on mobile ── */
    @media (max-width: 768px) {
      .vm-header-grid {
        grid-template-columns: 1fr !important;
      }
      .vm-header-left {
        border-right: none !important;
        border-bottom: 1px solid #d0d0c8 !important;
        padding-bottom: 20px !important;
        padding-top: 20px !important;
        margin-left: 0 !important;
        padding-right: 0 !important;
      }
      .vm-vline { display: none !important; }
      .vm-header-right {
        padding-left: 0 !important;
        padding-top: 20px !important;
        padding-bottom: 20px !important;
      }
    }

    /* ── Vision/Mission 3-col grid ── */
    @media (max-width: 900px) {
      .vm-grid {
        grid-template-columns: 1fr !important;
        gap: 32px !important;
      }
      .vm-centre-col { display: none !important; }
    }

    /* ── Mobile padding ── */
    @media (max-width: 600px) {
      .vm-section-pad { padding: 0 20px !important; }
      .vm-section-py  { padding-top: 56px !important; padding-bottom: 56px !important; }
    }
  `}</style>

  <div className="vm-section-pad vm-section-py" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>

    {/* ── HEADER ── */}
    <div style={{ position: "relative", marginBottom: 52 }}>

      {/* horizontal rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: 1, background: "#d0d0c8", transformOrigin: "left" }}
      />

      {/* vertical cross line — desktop only */}
      <div
        className="vm-vline"
        style={{ position: "absolute", top: "-40px", left: "210px", width: 1, height: "200px", background: "#c8ccd4" }}
      />

      <div
        className="vm-header-grid"
        style={{ display: "grid", gridTemplateColumns: "220px 1fr", alignItems: "stretch", minHeight: 100 }}
      >
        {/* LEFT — badge */}
        <motion.div
          className="vm-header-left"
          initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", alignItems: "center", paddingTop: 18, paddingBottom: 108, marginLeft: 42, paddingRight: 32 }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #999", borderRadius: 999, padding: "5px 25px 5px 24px", fontFamily: "'Poppins',sans-serif" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#1a1a2e", display: "block", flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.20em", textTransform: "uppercase" as const }}>
              VISION &amp; MISSION
            </span>
          </span>
        </motion.div>

        {/* RIGHT — heading */}
        <motion.div
          className="vm-header-right"
          initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", alignItems: "center", paddingLeft: 40, paddingTop: 28, paddingBottom: 28 }}
        >
          <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(20px,2.8vw,36px)", fontWeight: 700, lineHeight: 1.28, color: "#1a1a2e", margin: "0 0 28px 0" }}>
            India's most{" "}
            <span style={{ color: "#5f9bf5" }}>trusted co-operative<br />organization</span>
            {" "}for the marketing of sago<br />and starch products.
          </h2>
        </motion.div>
      </div>
    </div>

    {/* ── Vision | Centre image | Mission ── */}
    <div
      className="vm-grid"
      style={{ display: "grid", gridTemplateColumns: "1fr 210px 1fr", gap: 48, alignItems: "start" }}
    >
      {/* Vision */}
      <motion.div {...fadeUp(0.1)}>
        <h3 className="serif" style={{ fontSize: 24, fontWeight: 700, color: "#1a1a2e", marginBottom: 22 }}>Vision</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          {visionPoints.map((pt, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.55 }}
              style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <CheckCircle2 size={15} color={BLUE} style={{ flexShrink: 0, marginTop: 3 }} />
              <p style={{ fontSize: 13, lineHeight: 1.68, color: "#444", margin: 0 }}>{pt}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Centre image — hidden on mobile via .vm-centre-col */}
      <motion.div className="vm-centre-col" {...fadeUp(0.15)}>
        <img src="/vision.png" alt="Tapioca field" style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 16 }} />
      </motion.div>

      {/* Mission */}
      <motion.div {...fadeUp(0.1)}>
        <h3 className="serif" style={{ fontSize: 24, fontWeight: 700, color: "#1a1a2e", marginBottom: 22 }}>Mission</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          {missionPoints.map((pt, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.55 }}
              style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <CheckCircle2 size={15} color={BLUE} style={{ flexShrink: 0, marginTop: 3 }} />
              <p style={{ fontSize: 13, lineHeight: 1.68, color: "#444", margin: 0 }}>{pt}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>

    {/* ── Video banner ── */}
    <motion.div
      {...fadeUp(0.22)}
      onClick={() => { setVideoPlaying(true); videoRef.current?.play(); }}
      style={{ marginTop: 68, position: "relative", borderRadius: 22, overflow: "hidden", height: "clamp(180px,32vw,360px)", cursor: videoPlaying ? "default" : "pointer" }}
    >
      <video
        ref={videoRef} src="/about vdo.mp4" poster="/hero-about.jpg"
        preload="metadata" playsInline controls={videoPlaying}
        style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: videoPlaying ? "auto" : "none" }}
      />
      {!videoPlaying && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.36)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.93 }}
              style={{ width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.18)", border: "2.5px solid rgba(255,255,255,0.65)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(10px)" }}>
              <Play size={26} color="#fff" fill="#fff" />
            </motion.div>
          </div>
        </>
      )}
    </motion.div>
  </div>
</section>

{/* VIDEO MODAL */}
<AnimatePresence>
  {videoOpen && (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={() => setVideoOpen(false)}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div initial={{ scale: 0.86 }} animate={{ scale: 1 }} exit={{ scale: 0.86 }}
        onClick={e => e.stopPropagation()}
        style={{ width: "min(860px,92vw)", borderRadius: 14, overflow: "hidden", background: "#000" }}>
        <video src="/about vdo.mp4" controls autoPlay style={{ width: "100%", display: "block" }} />
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

{/* ══════════════════════════════════════════════════════
    3. Our History Timeline — mobile responsive
══════════════════════════════════════════════════════ */}
<section style={{ padding: "96px 0 80px", background: "#e6e8e3" }}>
  <style>{`
    .tl-icon-box {
      width: 76px; height: 76px; border-radius: 50%;
      background: #f0f0ec; border: 1.5px solid #c8ccd4;
      box-shadow: 0 2px 12px rgba(95,155,245,0.10);
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.35s, box-shadow 0.35s, border-color 0.35s;
      flex-shrink: 0; position: relative; z-index: 2; margin: 0 auto;
    }
    .tl-icon-box:hover { transform: translateY(-4px) scale(1.07); box-shadow: 0 10px 32px rgba(95,155,245,0.26); border-color: #5f9bf5; }
    .tl-icon-box img { width: 42px; height: 42px; object-fit: contain; display: block; }

    .tl-wrap { position: relative; }
    .tl-wrap::before {
      content: ''; position: absolute;
      top: 37px; left: 0; right: 0;
      height: 1px; background: #b0b8c4; z-index: 0;
    }
    .tl-col {
      flex: 0 0 calc(100% / 7); min-width: 150px; padding: 0 10px;
      display: flex; flex-direction: column; align-items: center; text-align: center;
    }

    /* ── header ── */
    .tl-hrow { display: grid; grid-template-columns: 260px 1fr; align-items: stretch; min-height: 110px; }
    .tl-hleft { display: flex; align-items: center; padding: 20px 42px 48px 0; position: relative; }
    .tl-hvline { position: absolute; top: -40px; left: 260px; width: 1px; height: 200px; background: #c8ccd4; }
    .tl-hright { display: flex; align-items: center; padding: 28px 0 28px 44px; }

    /* ════════ TABLET ≤ 860px ════════ */
    @media (max-width: 860px) {
      .tl-hrow { grid-template-columns: 1fr !important; }
      .tl-hleft { padding: 20px 0 !important; }
      .tl-hvline { display: none !important; }
      .tl-hright { padding: 20px 0 !important; }
    }

    /* ════════ MOBILE ≤ 768px ════════ */
    @media (max-width: 768px) {
      .tl-wrap::before { display: none; }
      .tl-track { flex-direction: column !important; gap: 24px !important; overflow-x: visible !important; }
      .tl-col {
        flex: none !important; min-width: unset !important;
        flex-direction: row !important; text-align: left !important;
        gap: 16px !important; align-items: flex-start !important;
        padding: 0 !important;
      }
      .tl-icon-box { margin: 0 !important; }
    }

    /* ════════ SMALL ≤ 480px ════════ */
    @media (max-width: 480px) {
      .tl-section-pad { padding: 0 20px !important; }
      .tl-icon-box { width: 56px !important; height: 56px !important; }
      .tl-icon-box img { width: 32px !important; height: 32px !important; }
    }

    /* ════════ SCROLL on mid-size ════════ */
    @media (min-width: 769px) and (max-width: 1100px) {
      .tl-track { overflow-x: auto !important; padding-bottom: 16px !important; }
    }
  `}</style>

  <div className="tl-section-pad" style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px" }}>

    {/* ── HEADER ── */}
    <div style={{ position: "relative", marginBottom: 72 }}>
      <motion.div
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.5 }}
        viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: 1, background: "#c8ccd4", transformOrigin: "left" }}
      />

      {/* vertical cross — desktop only, hidden via .tl-hvline on mobile */}
      <div className="tl-hvline" />

      <div className="tl-hrow">
        <motion.div className="tl-hleft"
          initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          <div style={{ position: "relative", zIndex: 1, marginLeft: 54 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #999", borderRadius: 999, padding: "5px 18px 5px 12px", background: "#e6e8e3", whiteSpace: "nowrap" as const }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, display: "block", flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.18em", textTransform: "uppercase" as const, fontFamily: "'Poppins',sans-serif" }}>OUR HISTORY</span>
            </span>
          </div>
        </motion.div>

        <motion.div className="tl-hright"
          initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}>
          <h2 className="serif" style={{ fontSize: "clamp(20px,3vw,40px)", lineHeight: 1.22, color: "#1a1a2e", margin: 0 }}>
            Our History Reflects a{" "}
            <span style={{ color: BLUE }}>Legacy of Growth,</span>{" "}
            Innovation, and Progress.
          </h2>
        </motion.div>
      </div>
    </div>

    {/* ── TIMELINE ── */}
    <div className="tl-wrap">
      <div className="tl-track" style={{ display: "flex", gap: 0, paddingBottom: 8 }}>
        {timelineItems.map((item, i) => (
          <motion.div key={i} className="tl-col"
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
            <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.09, type: "spring", stiffness: 220, damping: 16 }} style={{ marginBottom: 22 }}>
              <div className="tl-icon-box"><img src={`/h${i + 1}.png`} alt={item.label} /></div>
            </motion.div>
            <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 6, fontFamily: "'Poppins',sans-serif" }}>{item.era}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 10, lineHeight: 1.35, fontFamily: "'Poppins',sans-serif" }}>{item.label}</div>
            <p style={{ fontSize: 11.5, color: "#555", lineHeight: 1.68, margin: 0, fontFamily: "'Poppins',sans-serif" }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

{/* ══════════════════════════════════════════════════════
    4. Advanced Laboratory — mobile responsive
══════════════════════════════════════════════════════ */}
<section style={{ background: "#eef0eb", position: "relative", overflow: "hidden", paddingBottom: 80 }}>
  <style>{`
    @keyframes lab-float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-12px)} }
    .lab-float { animation: lab-float 4.5s ease-in-out infinite; }
    .lab-check-row { display: flex; gap: 14px; align-items: flex-start; padding: 22px 0; border-bottom: 1px solid #d8dcd4; }
    .lab-check-row:last-child { border-bottom: none; }

    /* ════════ TABLET ≤ 860px ════════ */
    @media (max-width: 860px) {
      /* 3D image: exit absolute, flow normally */
      .lab-3d {
        position: relative !important;
        top: auto !important; right: auto !important;
        width: 100% !important; max-width: 420px !important;
        margin: 24px auto 0 !important;
        display: block;
      }
      /* hide watermark on tablet/mobile */
      .lab-watermark-wrap { display: none !important; }
      /* collapse top area */
      .lab-top-area { padding-top: 32px !important; min-height: auto !important; }
      .lab-gap { height: 24px !important; }

      /* header collapses */
      .lab-header-row { flex-direction: column !important; }
      .lab-header-left {
        width: 100% !important; border-right: none !important;
        border-bottom: 1px solid #c0c4cc !important;
        padding: 20px 0 !important;
      }
      .lab-header-left .lab-vline { display: none !important; }
      .lab-header-right { padding: 20px 0 !important; }
    }

    /* ════════ MOBILE ≤ 600px ════════ */
    @media (max-width: 600px) {
      .lab-section-pad { padding: 0 20px !important; }
      .lab-check-row { gap: 12px !important; padding: 16px 0 !important; }
      .lab-check-body { font-size: 13px !important; }
    }
  `}</style>

  <div className="lab-section-pad" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>

    {/* ── TOP: watermark + 3D image ── */}
    <div className="lab-top-area" style={{ position: "relative", paddingTop: 56 }}>

      {/* watermark — desktop only */}
      <motion.div className="lab-watermark-wrap"
        initial={{ opacity: 0, x: -36 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "relative", zIndex: 0, userSelect: "none", pointerEvents: "none", lineHeight: 1 }}>
        {["ADVANCED", "LABORATORY"].map((word, wi) => (
          <motion.span key={wi}
            initial={{ opacity: 0, y: wi === 0 ? -18 : 18 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.85, delay: 0.1 + wi * 0.13 }}
            style={{ display: "block", fontFamily: "'Poppins',sans-serif", fontSize: "clamp(52px,8vw,116px)", fontWeight: 900, marginLeft: "-70px", color: "rgba(185,188,198,0.5)", letterSpacing: "-0.02em" }}>
            {word}
          </motion.span>
        ))}
      </motion.div>

      {/* 3D image */}
      <motion.div className="lab-3d"
        initial={{ opacity: 0, x: 50, y: 14 }} whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 1.0, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "absolute", top: 1, right: -150, width: "90%", maxWidth: 650, zIndex: 2 }}>
        <div>
          <img src="/lab.png" alt="Advanced Laboratory"
            style={{ width: "100%", display: "block", filter: "drop-shadow(0 20px 48px rgba(0,0,0,0.13))" }} />
        </div>
      </motion.div>
    </div>

    <div className="lab-gap" style={{ height: 48 }} />

    {/* ── INTERSECTION HEADER ── */}
    <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.5 }} viewport={{ once: true }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: 1, background: "#c0c4cc", transformOrigin: "left" }} />

    <div className="lab-header-row" style={{ display: "flex", alignItems: "stretch" }}>
      {/* LEFT */}
      <div className="lab-header-left"
        style={{ width: 220, flexShrink: 0, display: "flex", alignItems: "center", padding: "32px 32px 62px 0", borderRight: "1px solid #c0c4cc", position: "relative" }}>
        <div className="lab-vline" style={{ position: "absolute", top: -20, bottom: -10, right: -1, width: 1, height: "calc(100% + 1px)", background: "#c0c4cc" }} />
        <motion.div initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #aaa", borderRadius: 999, padding: "5px 18px 5px 12px", background: "#eef0eb", whiteSpace: "nowrap" as const, marginLeft: "20px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, display: "block", flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.18em", textTransform: "uppercase" as const, fontFamily: "'Poppins',sans-serif" }}>QUALITY</span>
          </span>
        </motion.div>
      </div>

      {/* RIGHT */}
      <motion.div className="lab-header-right"
        initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.24 }}
        style={{ flex: 1, padding: "32px 0 32px 44px" }}>
        <h2 className="serif" style={{ fontSize: "clamp(20px,2.5vw,34px)", lineHeight: 1.28, color: "#1a1a2e", marginBottom: 14 }}>
          Advanced Laboratory for{" "}<br />
          <span style={{ color: BLUE }}>Global Quality Standards.</span>
        </h2>
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.34, duration: 0.55 }}
          style={{ fontSize: 16, color: "#555", lineHeight: 1.78, textAlign: "justify", margin: 0, fontFamily: "'Poppins',sans-serif" }}>
          To stay at the forefront of scientific testing and certification, the SAGOSERVE Laboratory is equipped with state-of-the-art analytical instruments that bring international-level precision to its operations.
        </motion.p>
      </motion.div>
    </div>

    {/* ── CHECK ITEMS ── */}
    <div>
      {[
        { title: "ICP-MS (Inductively Coupled Plasma Mass Spectrometry)", body: "The ICP-MS instrument enables precise detection of trace elements and heavy metals such as lead, cadmium, arsenic, and mercury at extremely low levels (parts per billion). This technology ensures that tapioca sago and starch products meet strict national and international food safety standards, supporting reliable quality assurance and global competitiveness." },
        { title: "Protein Analyzer", body: "This instrument accurately measures the protein content in samples, which is essential for nutritional profiling. It helps validate the nutritional value of sago-based products and ensures compliance with international food labeling and health standards, strengthening the reputation of Salem Sago as a safe and nutritious food ingredient." },
      ].map((item, i) => (
        <motion.div key={i} className="lab-check-row"
          initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.08 + i * 0.14, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.16 + i * 0.14, type: "spring", stiffness: 240, damping: 16 }} style={{ flexShrink: 0, marginTop: 2 }}>
            <CheckCircle2 size={30} color={BLUE} fill={`${BLUE}20`} />
          </motion.div>
          <div>
            <motion.div initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.22 + i * 0.14, duration: 0.48 }}
              style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e", marginBottom: 10, fontFamily: "'Poppins',sans-serif" }}>
              {item.title}
            </motion.div>
            <motion.p className="lab-check-body" initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.27 + i * 0.14, duration: 0.52 }}
              style={{ fontSize: 18, color: "#555", lineHeight: 1.76, textAlign: "justify", margin: 0, fontFamily: "'Poppins',sans-serif" }}>
              {item.body}
            </motion.p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* ══════════════════════════════════════════════════════
    6. Certifications & Recognitions — mobile responsive
══════════════════════════════════════════════════════ */}
<section style={{ padding: "48px 0", background: "#eef0eb" }}>
  <style>{`
    .cert-row { display: flex; align-items: center; gap: 18px; padding: 18px 12px; border-bottom: 1px solid #d0d4cc; cursor: pointer; border-radius: 10px; transition: background 0.22s; position: relative; }
    .cert-row:first-child { border-top: 1px solid #d0d4cc; }
    .cert-row:hover { background: rgba(95,155,245,0.05); }
    .cert-row.active-cert { background: rgba(95,155,245,0.08); }
    .cert-row-num { font-family:'Poppins',sans-serif; font-size:13px; font-weight:700; color:#aab0bc; min-width:28px; flex-shrink:0; transition:color 0.22s; }
    .cert-row.active-cert .cert-row-num { color:${BLUE}; }
    .cert-row-title { font-family:'Poppins',sans-serif; font-size:15.5px; font-weight:700; color:#1a1a2e; flex:1; transition:color 0.22s; }
    .cert-row.active-cert .cert-row-title { color:${BLUE}; }
    .cert-row-bar { position:absolute; left:0; top:50%; transform:translateY(-50%); width:3px; height:0; background:${BLUE}; border-radius:2px; transition:height 0.3s; }
    .cert-row.active-cert .cert-row-bar { height:70%; }
    .cert-arrow-btn { width:36px; height:36px; border-radius:50%; border:1.5px solid #ccd0d8; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:background 0.25s,border-color 0.25s,transform 0.25s,color 0.25s; color:#aab0bc; }
    .cert-row:hover .cert-arrow-btn, .cert-row.active-cert .cert-arrow-btn { background:${BLUE}; border-color:${BLUE}; color:#fff; transform:rotate(-45deg); }
    .cert-img-panel { position:relative; border-radius:20px; overflow:hidden; background:#dde0d8; background-image:radial-gradient(circle,#c4c8c0 1px,transparent 1px); background-size:20px 20px; }
    .cert-img-panel img { width:100%; height:100%; object-fit:cover; display:block; transition:transform 0.55s; }
    .cert-img-panel:hover img { transform:scale(1.03); }
    .cert-glass { position:absolute; bottom:0; left:0; right:0; padding:28px 28px 24px; background:rgba(255,255,255,0.18); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border-top:1px solid rgba(255,255,255,0.35); }

    /* ── header layout ── */
    .cert-hrow { display: flex; align-items: stretch; }
    .cert-hleft { width:220px; flex-shrink:0; display:flex; align-items:center; padding:2px 42px 82px 0; margin-left:32px; position:relative; }
    .cert-hvline { position:absolute; top:-40px; right:-1px; width:1px; height:calc(100% + 1px); background:#c0c4cc; }

    /* ════════ TABLET ≤ 860px ════════ */
    @media (max-width: 860px) {
      .cert-main-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
      .cert-img-col { order: -1; }
      .cert-img-panel { height: 280px !important; }

      /* header collapses */
      .cert-hrow { flex-direction: column !important; }
      .cert-hleft { width:100% !important; margin-left:0 !important; padding:20px 0 !important; }
      .cert-hvline { display: none !important; }
      .cert-heading-col { padding: 20px 0 !important; }
    }

    /* ════════ MOBILE ≤ 600px ════════ */
    @media (max-width: 600px) {
      .cert-section-pad { padding: 0 20px !important; }
      .cert-row { padding: 14px 10px; gap: 12px; }
      .cert-row-title { font-size: 13.5px !important; }
      .cert-img-panel { height: 240px !important; border-radius: 14px !important; }
      .cert-glass { padding: 16px 16px 14px; }
      .cert-arrow-btn { width: 30px !important; height: 30px !important; }
    }
  `}</style>

  <div className="cert-section-pad" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px" }}>

    {/* ── INTERSECTION HEADER ── */}
    <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.5 }} viewport={{ once: true }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: 1, background: "#c0c4cc", transformOrigin: "left" }} />

    <div className="cert-hrow">
      {/* badge col */}
      <div className="cert-hleft">
        <div className="cert-hvline" />
        <motion.div initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #aaa", borderRadius: 999, padding: "5px 18px 5px 12px", background: "#eef0eb", whiteSpace: "nowrap" as const }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, display: "block" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.18em", textTransform: "uppercase" as const, fontFamily: "'Poppins',sans-serif" }}>Certification</span>
          </span>
        </motion.div>
      </div>

      {/* heading col */}
      <motion.div className="cert-heading-col" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.22 }}
        style={{ flex: 1, padding: "32px 0 32px 44px" }}>
        <h2 className="serif" style={{ fontSize: "clamp(20px,2.8vw,38px)", lineHeight: 1.22, color: "#1a1a2e", marginBottom: 12 }}>
          Certifications &amp; <span style={{ color: BLUE }}>Recognitions</span>
        </h2>
        <p style={{ fontSize: 14, color: "#555", lineHeight: 1.75, margin: 0, fontFamily: "'Poppins',sans-serif", maxWidth: 560 }}>
          At SAGOSERVE, quality, safety, and transparency are the pillars of our operations. Over the decades, our commitment to maintaining the highest standards in the production and marketing of sago and starch products has earned us multiple certifications and industry recognitions.
        </p>
      </motion.div>
    </div>

    {/* ── MAIN GRID ── */}
    <div className="cert-main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>

      {/* list */}
      <div>
        {certs.map((cert, i) => (
          <motion.div key={i} className={`cert-row${activeCert === i ? " active-cert" : ""}`}
            initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.06 + i * 0.09, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveCert(i)}>
            <div className="cert-row-bar" />
            <span className="cert-row-num">{cert.num}</span>
            <span className="cert-row-title">{cert.title}</span>
            <motion.div className="cert-arrow-btn" whileTap={{ scale: 0.9 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M1.5 11.5L11.5 1.5M11.5 1.5H4.5M11.5 1.5V8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* image */}
      <div className="cert-img-col">
        <AnimatePresence mode="wait">
          <motion.div key={activeCert} initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.97 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="cert-img-panel" style={{ height: 420, position: "relative" }}>
              <img src={certs[activeCert].image} alt={certs[activeCert].title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)" }} />
              <motion.div className="cert-glass" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.45 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.7)", fontFamily: "'Poppins',sans-serif", letterSpacing: "0.12em" }}>{certs[activeCert].num}</span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#fff", fontFamily: "'Poppins',sans-serif", lineHeight: 1.3 }}>{certs[activeCert].title}</span>
                </div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.88)", lineHeight: 1.68, margin: 0, fontFamily: "'Poppins',sans-serif" }}>{certs[activeCert].desc}</p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </div>
</section>

       {/* ══════════════════════════════════════════════════════
    8. Roll of Honor — no card, full width, mobile responsive
══════════════════════════════════════════════════════ */}
<section style={{ padding: "96px 0", background: "#eef0eb" }}>
  <style>{`
    /* ── person grid ── */
    .roh-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-top: 1px solid #c8ccc4;
    }
    .roh-cell {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid #c8ccc4;
      border-right: 1px solid #c8ccc4;
      transition: background 0.2s;
    }
    .roh-cell:nth-child(3n) { border-right: none; }
    .roh-cell:hover { background: rgba(95,155,245,0.05); }

    .roh-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      border: 1.5px solid #c8d0cc;
      background: linear-gradient(135deg,#c8d8f0,#a8c0e8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
    .roh-avatar img {
      width: 100%; height: 100%;
      object-fit: cover; display: block;
    }
    .roh-name {
      font-family: 'Poppins', sans-serif;
      font-size: 12px;
      font-weight: 700;
      color: #1a1a2e;
      line-height: 1.35;
      margin-bottom: 3px;
    }
    .roh-date {
      font-family: 'Poppins', sans-serif;
      font-size: 10.5px;
      color: #888;
      font-weight: 500;
    }

    /* ── header ── */
    .roh-hrow { display: flex; align-items: stretch; }
    .roh-hleft {
      width: 220px; flex-shrink: 0;
      display: flex; align-items: center;
      padding: 32px 32px 32px 0;
      border-right: 1px solid #c0c4cc;
      position: relative;
    }
    .roh-hright {
      flex: 1;
      padding: 32px 0 32px 44px;
    }

    /* ── current leader ── */
    .roh-leader {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
      padding: 28px 0 32px;
      border-bottom: 1px solid #c8ccc4;
    }
    .roh-leader-avatar {
      width: 72px; height: 72px;
      border-radius: 50%; overflow: hidden;
      border: 2px solid #c8d4e8;
      background: linear-gradient(135deg,#c8d8f0,#a8c0e8);
      display: flex; align-items: center;
      justify-content: center; font-size: 28px;
      flex-shrink: 0;
    }
    .roh-leader-avatar img { width:100%; height:100%; object-fit:cover; display:block; }

    /* ── responsive ── */
    @media (max-width: 860px) {
      .roh-grid { grid-template-columns: repeat(2,1fr) !important; }
      .roh-cell:nth-child(3n)  { border-right: 1px solid #c8ccc4; }
      .roh-cell:nth-child(2n)  { border-right: none; }
      .roh-hrow  { flex-direction: column; }
      .roh-hleft { width: 100%; border-right: none; border-bottom: 1px solid #c0c4cc; padding: 24px 0; }
      .roh-hright { padding: 24px 0; }
      .roh-leader { flex-direction: column; text-align: center; gap: 12px; }
    }
    @media (max-width: 560px) {
      .roh-grid { grid-template-columns: 1fr !important; }
      .roh-cell { border-right: none !important; }
      .roh-cell:nth-child(3n) { border-right: none !important; }
      .roh-cell:nth-child(2n) { border-right: none !important; }
      .roh-avatar { width: 40px; height: 40px; font-size: 16px; }
    }
  `}</style>

  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>

    {/* ── INTERSECTION HEADER ── */}
    <motion.div
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.5 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: 1, background: "#c0c4cc", transformOrigin: "left" }}
    />

    <div className="roh-hrow">
      {/* badge col */}
      <div className="roh-hleft">
        <div style={{ position: "absolute", top: -40, right: -1, width: 1, height: "calc(100% + 1px)", background: "#c0c4cc" }} />
        <motion.div initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #aaa", borderRadius: 999, padding: "5px 18px 5px 12px", background: "#eef0eb", whiteSpace: "nowrap" as const }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, display: "block" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1a1a2e", letterSpacing: "0.18em", textTransform: "uppercase" as const, fontFamily: "'Poppins',sans-serif" }}>Roll Of Honor</span>
          </span>
        </motion.div>
      </div>

      {/* heading col */}
      <motion.div className="roh-hright" initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.22 }}>
        <h2 className="serif" style={{ fontSize: "clamp(22px,2.8vw,38px)", lineHeight: 1.22, color: "#1a1a2e", marginBottom: 12 }}>
          Roll of <span style={{ color: BLUE }}>Honor</span>
        </h2>
        <p style={{ fontSize: 13.5, color: "#555", lineHeight: 1.72, margin: 0, fontFamily: "'Poppins',sans-serif", maxWidth: 560, textAlign: "justify" }}>
          We proudly honor the leaders and members whose dedication, vision, and service have contributed to the growth and success of SAGOSERVE. Their leadership has strengthened the cooperative and the sago industry over the years, leaving a legacy that continues to inspire our commitment to quality, fairness, and progress.
        </p>
      </motion.div>
    </div>

   
    {/* ── CURRENT LEADER ── */}
    <motion.div
      className="roh-leader"
      initial={{ opacity: 0, y: -12 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
    >
      <div className="roh-leader-avatar">
        <img src="/current-leader.jpg" alt="Tmt. Keerthy Priyadharshini"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        👤
      </div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", fontFamily: "'Poppins',sans-serif" }}>
          Tmt. Keerthy Priyadharshini, DRO
        </div>
        <div style={{ fontSize: 12.5, color: BLUE, fontWeight: 600, marginTop: 3, fontFamily: "'Poppins',sans-serif" }}>
          19.07.2024 – PRESENT
        </div>
      </div>
    </motion.div>

    {/* ── 3-COLUMN FULL-WIDTH GRID ── */}
    <div className="roh-grid">
      {[
        { name: "Thiru.Lalitaditya Neelam, I.A.S",        dates: "23.06.2023 – 18.07.2024" },
        { name: "D. SIVAKUMAR, BE, MBA, M.Phil.,",         dates: "18.05.2023 – 22.06.2023" },
        { name: "Tmt. M.N. POONGODI, I.A.S.,",            dates: "13.12.2022 – 17.05.2023" },
        { name: "D. SIVAKUMAR, BE, MBA, M.Phil.,",         dates: "17.06.2022 – 12.12.2022" },
        { name: "K. SHANTHI, I.A.S.,",                    dates: "30.05.2022 – 15.06.2022" },
        { name: "C. KATHIRAVAN, I.A.S.,",                 dates: "19.11.2021 – 29.05.2022" },
        { name: "D. SIVAKUMAR, BE, MBA, M.Phil.,",         dates: "12.11.2021 – 19.11.2021" },
        { name: "J.E. PADMAJA, I.A.S.,",                  dates: "14.06.2021 – 12.11.2021" },
        { name: "N. SATHEESH, I.F.S.,",                   dates: "29.10.2018 – 14.06.2021" },
        { name: "R. GAJALAKSHMI, I.A.S.,",                dates: "05.06.2017 – 08.10.2018" },
        { name: "Dr. M. RAJENDRAN, I.A.S.,",              dates: "07.09.2016 – 31.05.2017" },
        { name: "K.RAJU, B.E, M.B.A.,",                   dates: "08.07.2016 – 09.09.2016" },
        { name: "V. SANTHA, I.A.S.,",                     dates: "07.03.2014 – 05.07.2016" },
        { name: "K. GOVINDARAJAN, M.E.,",                 dates: "18.01.2014 – 07.03.2014" },
        { name: "K.K. KAUSHAL, I.F.S.,",                  dates: "11.09.2010 – 18.01.2014" },
        { name: "HARMANDER SINGH, I.A.S.,",               dates: "29.09.2009 – 10.09.2010" },
        { name: "K. GOVINDARAJAN, M.E.,",                 dates: "07.08.2009 – 29.09.2009" },
        { name: "HARSAHAY MEENA, I.A.S.,",                dates: "13.03.2008 – 17.08.2008" },
        { name: "K. MAHARABUSHANAM, M.A.,",               dates: "31.10.2007 – 10.03.2008" },
        { name: "D. RAAJENDIRAN, I.A.S.,",                dates: "01.08.2006 – 31.10.2007" },
        { name: "R. EKAMBARAM, B.E.,M.B.A.,",             dates: "20.01.2006 – 01.07.2006" },
        { name: "K. ASHOKVARDHAN SHETTY, I.A.S.,",        dates: "21.07.2003 – 20.01.2006" },
        { name: "JATINDRANATH SWAIN, I.A.S.,",            dates: "15.11.2002 – 20.07.2003" },
        { name: "R. EKAMBARAM, B.E.,",                    dates: "12.06.2002 – 15.11.2002" },
        { name: "S.K. PRABAKAR, I.A.S.,",                 dates: "13.08.2001 – 12.06.2002" },
        { name: "T.N.RAMANATHAN, I.A.S.,",                dates: "28.05.1999 – 13.06.2001" },
        { name: "M.S.S. RAVI, B.E.,",                     dates: "05.04.1996 – 26.05.1999" },
        { name: "P. SIVASANKARAN, I.A.S.,",               dates: "13.06.1999 – 05.04.1999" },
        { name: "Md. NASIMUDDIN, I.A.S.,",                dates: "06.09.1995 – 12.05.1998" },
        { name: "V. VELAYUTHAM, B.Com.,",                 dates: "18.07.1996 – 05.09.1996" },
        { name: "SANDEEP SAXENA, I.A.S.,",                dates: "20.03.1995 – 17.07.1996" },
        { name: "VISHWANATH SHEGANKAR, I.A.S.,",          dates: "15.09.1992 – 20.03.1995" },
        { name: "HANSRAJ VERMA, I.A.S.,",                 dates: "13.07.1990 – 30.09.1992" },
        { name: "ASHOK KUMAR GUPTA, I.A.S.,",             dates: "24.07.1989 – 05.06.1990" },
        { name: "N. NARAYANASAMY, B.A.,",                 dates: "19.05.1989 – 24.07.1989" },
        { name: "V.M. SUNDRAM, B.A,",                     dates: "26.10.1988 – 18.05.1989" },
        { name: "GABRIEL JEYARAJ, B.A.,",                 dates: "14.07.1987 – 25.10.1988" },
        { name: "DIPAK JAIN, I.A.S.,",                    dates: "08.08.1986 – 26.05.1987" },
        { name: "R.N. CHOUBEY, I.A.S.,",                  dates: "21.06.1985 – 08.06.1986" },
        { name: "RAMESHRAM MISHRA, I.A.S.,",              dates: "20.07.1984 – 11.07.1985" },
        { name: "E.N. PERIYASAMY, B.Com.,",               dates: "25.05.1984 – 19.06.1984" },
        { name: "N. NATARAJAN, B.Com,",                   dates: "18.07.1981 – 30.04.1984" },
      ].map((person, i) => (
        <motion.div
          key={i}
          className="roh-cell"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Math.floor(i / 3) * 0.05 + (i % 3) * 0.04, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="roh-avatar">👤</div>
          <div>
            <div className="roh-name">{person.name}</div>
            <div className="roh-date">{person.dates}</div>
          </div>
        </motion.div>
      ))}
    </div>

  </div>
</section>

        {/* <TestimonialsSection /> */}
        <Footer />
      </div>
    </>
  );
}