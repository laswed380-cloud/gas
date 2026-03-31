"use client";
import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import AIGasSpecialistChat from "@/components/AIGasSpecialistChat";
import {
  Menu, X, ChevronDown, ChevronUp, ArrowRight, Phone, Mail, MapPin,
  Wrench, Sparkles, Truck, Headphones, ClipboardList, Lightbulb,
  CheckCircle, MessageCircle, ArrowUp, Zap, Flame, Leaf, Factory,
  Shield, Clock, TrendingDown, Star, AlertCircle, Globe, Users,
  FlaskConical, Droplets, Wind, Sun, ChevronRight
} from "lucide-react";

const C = {
  g1: "#0a1f0a", g2: "#1a4a1a", g3: "#2d7a1f", g4: "#3fa832",
  gL: "#f0f9ed", gXL: "#f8fdf7",
  gold: "#d4a843", goldL: "#fdf5e0",
  bg: "#ffffff", dark: "#050f05", body: "#2a3828",
  muted: "#6b8064", border: "#d4e8cc",
  white: "#fff",
  accent1: "#00c853", accent2: "#69f0ae",
  teal: "#00897b",
};
const R = 14;
const SH = "0 1px 12px rgba(10,31,10,0.07)";
const SH2 = "0 8px 32px rgba(10,31,10,0.13)";
const SH3 = "0 20px 60px rgba(10,31,10,0.18)";

const LOGO = "data:image/webp;base64,UklGRjgFAABXRUJQVlA4ICwFAADwFwCdASpQAFAAPplCl0glpCIhL1qrsLATCWwAz4/N8d3tjqSB70WbZ7njNNp3o6fa8p4rRKn+g4cZXbBXTWzTvITqGrSvFNpZF9WE1LbtOz8Q3k5CU/nufZOALCMKURjjtcS8Z9KaBErK1Mrmn7JNQp3GM+jpsMHdPPbLu7Tp6Hpr0lnoRDV6zO308cMfa5Or7wHRP3BCgbhUQJ8HhSN27NL/Zpa05LhBzEGWH+Pl/MG1v3SKZ3TNN70bFYFhgGZ7xFNV4QAmAAD+/u1QEpLfqe1cWaZwYU7CJLjctIkhBf3ILEL3L8cvbhGYOI1fZrwbHWMLjMnd9XVBWG+4qe3qF3WIjcE8DrNAYP36sm1IQBdZJbDpw9worJid92WWlWoD7X9xnh1lalwfK9+/giyob+YbEc0+wS4dngao7guRuXLqszeio1zNxXHxWwNhX1ECFfmiuk8jU2hI/QUjfDR9awJNFSnIvfR/sOd0JVLNHgqhEr3aMxF8ueHINYJbSsas28hs+Ce0zO+ccYzsTYOi3Evop3A1uf2cKc6kYV/ZQ9I2sE7yJ89M8q+s/nElpt1eZpZzleSxADnUaCGVJ8dEg+FZc0mIKVm9V7Bt6+Do3LMzAFLR7nBMV5bTZKyuHQ3GO5Vhm13zbwFLbitXqSl0GoltoJI/WoS5X5YqoxKoORE34aEIf95DW0muJhu5ghR9HTcKHbXBBd0svtr7/H7+TPwLiwVb+OtUmI0kb2JZ4zjDUhzvV0diPX+nH4x5zNCcIiMf9erSk00GWF6zz7X+3P9XHs+0uEFI/ib4xp74Ck8Xvvr9+qvaNb7kVv77BdYOUzPs3eIh2Ia2fVFWRCeZx5wLfM9tdWhTt0PbIs/kEA7Tka2u0WX5chNwH1Hfvwv/xeWftg5H03MUBauUUZT8TvPCjSRKCKTz55VHjxP0xbXmzcdCwGtvehCwVVs1T9Uopo3Y81Ga46tgTJhHdrZ75N+4nUS+PFF0DoH1DXGqzx1/iJSccjoAvJXZi7Qai/qNlvpj+5g9/rA2F1Dp0s1utxhkXxYclP5Av3F/YO4VfhAe19MXvBs8ytPkTc4IS2m2zABDVfavWOXish4GspNJr2Kr/lCXIx1scGp47wdUk769i3BV+N5/xqQhqCPOaatmzhrfIdr58YWbOynSdjbmBBUm3eVqZAzjON9J6Fqw06NQFCKqthPa8nutk5xij/fTA4P3GUjIpqZJTSvFfxKANpXEHDneQrwyxDaihS0PoUEORKLAo/q26Vwow7blm7jox12pGJgE9MG8CCV7sF5vAcjxPGmnH29gil0tc3yDtub887hrJRUe2LyZJ9L43Z9GWKRxXz/GQIFL6HskQJ9hak60waLJkrEbWtmvkcNw27ztStWaxbG+ToNNRgAa2iK22uqwBcXKFCtguXC+1iDOQWxmPG+Utf9/Q3qRAWSZISI9rdml6s6sUP4aViVrgJ3A3vhApC5rWZYU0YnMlJq6+rrSuMZLCRNKCzWDRX5j7gwqZNd2ziWfKEUkk5O3vt2xRwrSOrGGYaSr86AkdxtUAmIhAMdM/Yoh5n/XM7nAK8o4jk+sZyV3xAK+DNgZ/mOlaj758N40/2+nth4rQCE31g+oa8dPioeoVOXIn3JVpVvm2vzWvyvq4i2xUQj1USqxCkJ4MrM7H/thr6bfXvKm2f7C2unR9Nj4CtELdy1reM3Z8MdPp6cyURY/F5HRlaYnJmFrC9rM32LfjXsx/uA5rhhKSiiJDOcDUcAA";

const PRODUCTS = [
  { name: "Ethanol Commercial Stove", cat: "Kitchen", tag: "Restaurants · Dhabas · Canteens", desc: "Clean-burning, instant ignition. Drop-in LPG replacement with identical flame control. Zero soot, zero smoke, zero carbon deposits.", icon: <Flame size={32} color="#69f0ae" />, badge: "Most Popular", gradient: "linear-gradient(135deg, #1a4a1a, #2d7a1f)" },
  { name: "High-Capacity Multi-Burner", cat: "Kitchen", tag: "Hotels · Canteens · Institutions", desc: "Industrial-grade multi-ring burner for high-volume cooking. Handles heavy wok, tandoor, and large vessel loads without compromise.", icon: <Zap size={32} color="#69f0ae" />, badge: "", gradient: "linear-gradient(135deg, #0a2a0a, #1a4a1a)" },
  { name: "CNG/CBG Conversion Kit", cat: "Conversion", tag: "Any Existing LPG Setup", desc: "Convert existing LPG burners to CNG or compressed biogas. 2-hour install. PESO-aligned. Fully reversible if needed.", icon: <Wind size={32} color="#69f0ae" />, badge: "Quick Install", gradient: "linear-gradient(135deg, #1a4a1a, #00897b)" },
  { name: "Industrial Biomass Boiler", cat: "Industrial", tag: "Factories · Laundries · Process Plants", desc: "Complete boiler conversion from LPG/diesel to biomass pellets. Highest savings of any alternative fuel. Abundant Karnataka supply.", icon: <Factory size={32} color="#69f0ae" />, badge: "Best Savings", gradient: "linear-gradient(135deg, #0a2a0a, #1a4a1a)" },
  { name: "Biomass Pellet Storage & Feeder", cat: "Industrial", tag: "Factory Boilers", desc: "Automated hopper with screw-feed mechanism. 7-day storage capacity. Weather-sealed enclosure. Continuous, unattended fuel supply.", icon: <Leaf size={32} color="#69f0ae" />, badge: "", gradient: "linear-gradient(135deg, #1a4a1a, #2d7a1f)" },
  { name: "Methanol Industrial Burner", cat: "Industrial", tag: "Furnaces · Process Heat", desc: "High-temperature methanol combustion for industrial process heating. Made from Indian coal and biomass feedstock. BIS IS 18698 compliant.", icon: <FlaskConical size={32} color="#69f0ae" />, badge: "", gradient: "linear-gradient(135deg, #0a2a0a, #1a4a1a)" },
  { name: "Commercial Induction System", cat: "Kitchen", tag: "Hospitals · Modern Kitchens", desc: "Zero-fuel, zero-emission cooking. Complete independence from gas supply chains. Precise temperature control with zero fire risk.", icon: <Sun size={32} color="#69f0ae" />, badge: "Zero Fuel", gradient: "linear-gradient(135deg, #1a4a1a, #00897b)" },
  { name: "CNG Cascade Storage System", cat: "Industrial", tag: "Campuses · Hotels · Factories", desc: "High-pressure CNG/CBG cascade with auto-manifold switching. 250-bar storage. Direct bulk LPG replacement for large facilities.", icon: <Shield size={32} color="#69f0ae" />, badge: "", gradient: "linear-gradient(135deg, #0a2a0a, #1a4a1a)" },
  { name: "Dual-Fuel Hybrid System", cat: "Conversion", tag: "Hospitals · Hotels · Critical Operations", desc: "CBG/CNG primary + electric induction backup. Auto-switches on any supply interruption. Engineered for guaranteed zero downtime.", icon: <Zap size={32} color="#69f0ae" />, badge: "Zero Downtime", gradient: "linear-gradient(135deg, #1a4a1a, #2d7a1f)" },
  { name: "Ethanol Bulk Storage Tank", cat: "Industrial", tag: "Large Kitchens · Canteens · Chains", desc: "500L–2000L ethanol storage with safety valves, level indicator, and auto-feed distribution to multiple stoves simultaneously.", icon: <Droplets size={32} color="#69f0ae" />, badge: "", gradient: "linear-gradient(135deg, #0a2a0a, #1a4a1a)" },
];

const FUELS = [
  { name: "Ethanol", full: "Bio-Ethanol", icon: <Flame size={22} color="#3fa832" />, cal: "30 MJ/kg", flame: "1,920°C", save: "15–25%", best: "All Food Service · Restaurants · Dhabas", pros: "Zero soot, instant ignition, food-safe combustion, no toxic byproducts, abundant Indian supply, works with most existing burners", safe: "High", highlight: true },
  { name: "CNG", full: "Compressed Natural Gas", icon: <Wind size={22} color="#3fa832" />, cal: "52 MJ/kg", flame: "1,950°C", save: "10–20%", best: "Hotels · Large Kitchens", pros: "Identical to LPG behavior, piped or cascade delivery, government-backed infrastructure", safe: "Very High", highlight: false },
  { name: "CBG", full: "Compressed Biogas", icon: <Leaf size={22} color="#3fa832" />, cal: "52 MJ/kg", flame: "1,900°C", save: "10–20%", best: "Hotels · Kitchens", pros: "100% renewable, identical to CNG behavior, full Indian supply chain, SATAT-backed", safe: "Very High", highlight: false },
  { name: "Methanol", full: "Methyl Alcohol", icon: <FlaskConical size={22} color="#3fa832" />, cal: "23 MJ/kg", flame: "1,870°C", save: "20–30%", best: "Factories · Industrial Furnaces", pros: "Made from Indian coal/biomass, very low NOx, BIS IS 18698 standard, excellent for process heat", safe: "Moderate", highlight: false },
  { name: "Biomass", full: "Pellets/Briquettes", icon: <Leaf size={22} color="#3fa832" />, cal: "18 MJ/kg", flame: "1,200°C", save: "25–40%", best: "Factory Boilers", pros: "Cheapest fuel available, abundant in Karnataka, no special license needed, highest boiler savings", safe: "Very High", highlight: false },
  { name: "Electric", full: "Induction Cooking", icon: <Zap size={22} color="#3fa832" />, cal: "N/A", flame: "Precise", save: "20–30%", best: "Modern Kitchens · Hospitals", pros: "Zero fuel dependency, zero emission, safest option available, no supply chain risk at all", safe: "Highest", highlight: false },
];

const FAQS = [
  { q: "Why is ethanol your recommended fuel for restaurants?", a: "Ethanol is food-safe, produces zero soot, has instant ignition identical to LPG, and is the most available alternative fuel in India. It requires minimal burner modifications, and food quality is completely unaffected — your customers will not notice any difference." },
  { q: "What alternatives to LPG do you offer?", a: "We support ethanol (primary for kitchens), CNG/CBG, methanol (industrial), biomass pellets (boilers), and commercial induction systems. Our AI advisor helps you choose the right one for your specific setup and urgency." },
  { q: "Can you convert my existing stoves and burners?", a: "Yes — this is our core strength. We modify your existing LPG equipment to run on alternative fuels. Most kitchens do not require replacing any equipment at all. We also supply brand new ethanol and multi-fuel systems." },
  { q: "How quickly can you get my business running?", a: "Kitchen ethanol conversions: 24–48 hours. Factory boilers: 3–7 days. We prepare off-site to minimise your downtime and disruption." },
  { q: "Will the fuel change affect my food quality?", a: "No. Ethanol and CBG produce clean, consistent heat identical to LPG. Our technicians calibrate your equipment to match your existing flame profiles. Many clients report improved consistency after switching." },
  { q: "How much will I actually save?", a: "15–40% on fuel costs depending on the fuel type. Ethanol gives restaurants 15–25% savings. Biomass pellets offer the highest savings for factory boilers. We calculate exact savings before you commit — no surprises." },
  { q: "Is ethanol safe for commercial kitchens?", a: "Yes. Ethanol is used in commercial kitchens across Europe and Southeast Asia. It is food-safe, produces no toxic byproducts, and leaves no harmful residue on cooking surfaces. Our installations include all required safety mechanisms." },
  { q: "Do you serve areas outside Bangalore?", a: "Currently focused on Bangalore and surrounding industrial areas. Expanding to Chennai, Hyderabad, and Pune within 6 months." },
];

const CONVERSIONS = [
  { from: "LPG Stove", to: "Ethanol", best: "Restaurants · Dhabas", time: "1–2 days", save: "15–25%" },
  { from: "LPG Burner", to: "CBG", best: "Hotels · Canteens", time: "2–3 days", save: "10–20%" },
  { from: "LPG/Diesel Boiler", to: "Biomass", best: "Factories", time: "3–7 days", save: "25–40%" },
  { from: "LPG/Diesel", to: "Methanol", best: "Industrial Furnaces", time: "3–5 days", save: "20–30%" },
  { from: "Any Gas Stove", to: "Induction", best: "Modern Kitchens", time: "1–2 days", save: "20–30%" },
  { from: "Any System", to: "Hybrid", best: "Hospitals · Critical Ops", time: "5–7 days", save: "15–25%" },
];

type AssessmentResult = { fuel: string; why: string; alt: string; save: string; time: string; payback: string; };
type SectionProps = { children?: ReactNode; id?: string; bg?: string; style?: CSSProperties; };

export default function GasShield() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [prodCat, setProdCat] = useState("All");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [aiForm, setAiForm] = useState({ biz: "", fuel: "", vol: 20 });
  const [aiResult, setAiResult] = useState<AssessmentResult | null>(null);
  const [aiLoad, setAiLoad] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", type: "", urgency: "" });
  const [formDone, setFormDone] = useState(false);
  const [fuelTab, setFuelTab] = useState(0);

  useEffect(() => {
    const h = () => { setScrolled(window.scrollY > 50); setShowTop(window.scrollY > 500); };
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const nav = [{ l: "Solutions", id: "solutions" }, { l: "Products", id: "products" }, { l: "Fuels", id: "compare" }, { l: "Contact", id: "contact" }];
  const prods = prodCat === "All" ? PRODUCTS : PRODUCTS.filter(p => p.cat === prodCat);

  const runAssess = () => {
    if (!aiForm.biz || !aiForm.fuel) return;
    setAiLoad(true); setAiResult(null);
    setTimeout(() => {
      const f = aiForm.biz === "Factory";
      const h = aiForm.biz === "Hotel" || aiForm.biz === "Hospital";
      const hi = aiForm.vol > 50;
      setAiResult({
        fuel: f ? "Biomass Pellets" : h ? "CBG / Ethanol" : "Ethanol",
        why: f ? "Lowest cost per unit heat for industrial boilers. Abundant supply in Karnataka." : h ? "Clean combustion identical to LPG with no food safety impact." : "Food-safe, zero soot, instant ignition — minimal changes to your existing setup.",
        alt: f ? "Methanol · CBG" : h ? "Ethanol · Hybrid System" : "CBG · Induction",
        save: f ? (hi ? "₹80K – ₹3L/month" : "₹30K – ₹1L/month") : h ? "₹20K – ₹1L/month" : hi ? "₹12K – ₹50K/month" : "₹4K – ₹18K/month",
        time: f ? "5–7 days" : "1–3 days",
        payback: f ? "3–6 months" : "4–8 months",
      });
      setAiLoad(false);
    }, 2000);
  };

  function Sec({ children, id, bg, style: s }: SectionProps) {
    const ref = useRef<HTMLElement | null>(null);
    const [v, setV] = useState(false);
    useEffect(() => {
      if (!ref.current) return;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.05 });
      o.observe(ref.current);
      return () => o.disconnect();
    }, []);
    return (
      <section ref={ref} id={id} style={{ padding: "96px 24px", background: bg || C.bg, opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(20px)", transition: "all 0.85s cubic-bezier(0.16,1,0.3,1)", ...(s || {}) }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>{children}</div>
      </section>
    );
  }

  const card: CSSProperties = { background: C.white, border: `1px solid ${C.border}`, borderRadius: R, boxShadow: SH };
  const btn1: CSSProperties = { padding: "14px 28px", borderRadius: R, border: "none", background: `linear-gradient(135deg, ${C.g4}, ${C.g2})`, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 4px 20px rgba(45,122,31,0.3)", letterSpacing: 0.2 };
  const btn2: CSSProperties = { ...btn1, background: "transparent", border: `2px solid ${C.g3}`, color: C.g2, boxShadow: "none" };
  const pill = (a: boolean): CSSProperties => ({ padding: "8px 18px", borderRadius: 40, border: `1.5px solid ${a ? C.g3 : C.border}`, background: a ? C.gL : C.white, color: a ? C.g2 : C.body, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" });
  const inp: CSSProperties = { width: "100%", padding: "13px 16px", borderRadius: R, border: `1.5px solid ${C.border}`, fontSize: 14, color: C.dark, background: C.white };
  const lbl: CSSProperties = { fontSize: 11, fontWeight: 800, color: C.muted, display: "block", marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" };

  return (
    <div style={{ fontFamily: "'Outfit', -apple-system, sans-serif", color: C.body, background: C.bg }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        html { scroll-behavior: smooth; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::selection { background: ${C.gL}; color: ${C.g1}; }
        input, select, button { font-family: inherit; }
        img { display: block; max-width: 100%; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pdot { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(0.6)} }
        @keyframes float { 0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 24px rgba(63,168,50,0.18)}50%{box-shadow:0 0 48px rgba(63,168,50,0.38)} }
        @keyframes slideDown { from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)} }
        .coming-bar { animation: slideDown 0.5s ease; }
        .float-el { animation: float 4s ease-in-out infinite; }
        .glow-el { animation: glow 3s ease-in-out infinite; }
        .prod-card { transition: all 0.3s cubic-bezier(0.16,1,0.3,1); }
        .prod-card:hover { transform: translateY(-6px); box-shadow: ${SH3}; }
        .nav-link:hover { color: ${C.g3}; }
        .btn-hover:hover { opacity: 0.88; transform: translateY(-1px); }
        @media (max-width: 900px) {
          .dsk { display: none !important; }
          .mob { display: flex !important; }
          .grid2 { grid-template-columns: 1fr !important; }
          .grid3 { grid-template-columns: 1fr !important; }
          .grid4 { grid-template-columns: repeat(2,1fr) !important; }
          .grid5 { grid-template-columns: repeat(3,1fr) !important; }
          .hero-split { flex-direction: column !important; }
        }
        @media (max-width: 600px) {
          .grid4 { grid-template-columns: 1fr !important; }
        }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${C.gXL}; }
        ::-webkit-scrollbar-thumb { background: ${C.g3}; border-radius: 3px; }
      `}</style>

      {/* COMING SOON BAR */}
      <div className="coming-bar" style={{ background: `linear-gradient(135deg, ${C.g1} 0%, ${C.g2} 100%)`, padding: "10px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.015) 12px, rgba(255,255,255,0.015) 24px)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap", position: "relative" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: C.gold, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", borderRadius: 20, letterSpacing: 2, flexShrink: 0 }}>🚀 COMING SOON</span>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", fontWeight: 500 }}>
            <strong style={{ color: C.accent2 }}>Gas Shield App</strong> — real-time fuel tracking, automated delivery & AI energy management. Launching Q3 2026.
          </p>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: 4 }}>
            <AlertCircle size={11} /> Early access: contact us
          </span>
        </div>
      </div>

      {/* NAV */}
      <header style={{ position: "fixed", top: 40, left: 0, right: 0, zIndex: 1000, padding: "13px 24px", background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.65)", boxShadow: scrolled ? "0 1px 24px rgba(10,31,10,0.08)" : "none", transition: "all 0.4s", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: scrolled ? `1px solid ${C.border}` : "none" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div onClick={() => go("hero")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ position: "relative", width: 40, height: 40 }}>
              <img src={LOGO} alt="Gas Shield" style={{ width: 40, height: 40, objectFit: "contain" }} />
              <div style={{ position: "absolute", inset: -2, borderRadius: "50%", border: `2px solid ${C.g3}`, opacity: 0.25 }} />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.g1, letterSpacing: -0.5, lineHeight: 1.1 }}>Gas Shield</div>
              <div style={{ fontSize: 9, color: C.muted, letterSpacing: 2.5, textTransform: "uppercase", fontWeight: 700 }}>Solutions</div>
            </div>
          </div>
          <nav className="dsk" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {nav.map(n => <span key={n.id} className="nav-link" onClick={() => go(n.id)} style={{ fontSize: 14, fontWeight: 500, color: C.body, cursor: "pointer", transition: "color 0.2s" }}>{n.l}</span>)}
            <button className="btn-hover" onClick={() => go("advisor")} style={{ ...btn1, padding: "10px 22px", fontSize: 13, transition: "all 0.2s" }}>
              <Sparkles size={14} /> Free Assessment
            </button>
          </nav>
          <button className="mob" onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", alignItems: "center" }}>
            {menuOpen ? <X size={22} color={C.g1} /> : <Menu size={22} color={C.g1} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 1001, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }} onClick={() => setMenuOpen(false)}>
          <div onClick={e => e.stopPropagation()} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "80%", maxWidth: 300, background: C.white, padding: "80px 24px 24px", boxShadow: SH3 }}>
            <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 20, background: C.gXL, border: "none", cursor: "pointer", width: 36, height: 36, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={18} color={C.g1} />
            </button>
            {nav.map(n => <button key={n.id} onClick={() => go(n.id)} style={{ display: "block", width: "100%", padding: "16px 0", fontSize: 17, fontWeight: 600, color: C.g1, background: "none", border: "none", borderBottom: `1px solid ${C.border}`, textAlign: "left", cursor: "pointer" }}>{n.l}</button>)}
            <a href="tel:+918147644747" style={{ display: "flex", marginTop: 28, ...btn1, textDecoration: "none", justifyContent: "center" }}><Phone size={16} /> +91 8147644747</a>
          </div>
        </div>
      )}

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "150px 24px 80px", background: `linear-gradient(160deg, ${C.white} 0%, ${C.gXL} 55%, ${C.gL} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: "5%", top: "10%", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, rgba(63,168,50,0.07) 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: "-8%", bottom: "-5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, rgba(45,122,31,0.04) 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: "12%", top: "18%", opacity: 0.05, pointerEvents: "none" }}>
          <div style={{ width: 360, height: 360, border: `2px solid ${C.g3}`, borderRadius: "50%", position: "absolute" }} />
          <div style={{ width: 240, height: 240, border: `1px solid ${C.g3}`, borderRadius: "50%", position: "absolute", top: 60, left: 60 }} />
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2, width: "100%" }}>
          <div className="hero-split" style={{ display: "flex", alignItems: "center", gap: 56, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 500px", minWidth: 0 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(63,168,50,0.09)", border: `1px solid rgba(63,168,50,0.22)`, borderRadius: 40, padding: "6px 16px", fontSize: 11, fontWeight: 800, color: C.g3, letterSpacing: 2, textTransform: "uppercase", marginBottom: 28 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.g4 }} /> India's Alternative Energy Platform
              </div>
              <h1 style={{ fontSize: "clamp(30px, 5.5vw, 60px)", fontWeight: 900, color: C.g1, lineHeight: 1.03, marginBottom: 22, letterSpacing: -2 }}>
                Your Business Doesn't Stop.
                <br />
                <span style={{ background: `linear-gradient(135deg, ${C.g4}, ${C.g3})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>We Make Sure of It.</span>
              </h1>
              <p style={{ fontSize: 18, color: C.body, lineHeight: 1.8, marginBottom: 12, maxWidth: 540, fontWeight: 400 }}>
                Converting Indian restaurants, hotels, and factories from LPG to clean alternative fuels — ethanol, CBG, biomass, and more — with guaranteed supply and 72-hour conversion.
              </p>
              <p style={{ fontSize: 13, color: C.gold, fontWeight: 700, fontStyle: "italic", marginBottom: 36 }}>
                "Aap akele nahi hain. Hum aapke saath hain." — You are not alone. We are with you.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
                <button className="btn-hover" onClick={() => go("advisor")} style={{ ...btn1, transition: "all 0.2s" }}>Get Free Assessment <ArrowRight size={16} /></button>
                <a href="tel:+918147644747" style={{ ...btn2, textDecoration: "none" }}><Phone size={16} /> +91 8147644747</a>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[{ e: "🏭", t: "50+ Businesses" }, { e: "⚡", t: "72-hr Conversion" }, { e: "🇮🇳", t: "100% Indian Supply" }, { e: "💰", t: "Save 15–40%" }].map((b, i) => (
                  <span key={i} style={{ padding: "7px 14px", borderRadius: 40, background: "rgba(255,255,255,0.9)", border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600, color: C.g1, backdropFilter: "blur(10px)" }}>{b.e} {b.t}</span>
                ))}
              </div>
            </div>
            {/* Hero visual — no external image */}
            <div className="float-el dsk" style={{ flex: "0 0 auto" }}>
              <div className="glow-el" style={{ width: 300, height: 300, borderRadius: 32, background: `linear-gradient(135deg, ${C.g2}, ${C.g1})`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 18px, rgba(255,255,255,0.025) 18px, rgba(255,255,255,0.025) 36px)" }} />
                <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                  <Flame size={72} color={C.accent2} style={{ margin: "0 auto 14px" }} />
                  <div style={{ fontSize: 14, fontWeight: 800, color: "rgba(255,255,255,0.9)", letterSpacing: 3, textTransform: "uppercase" }}>Ethanol</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 6, letterSpacing: 0.5 }}>Food Safe · Zero Soot · Instant Start</div>
                </div>
              </div>
              {[{ t: "Zero Soot", s: "Clean kitchen air", pos: { top: -12, right: -20 } as CSSProperties }, { t: "Food Safe", s: "FSSAI compliant", pos: { bottom: -12, left: -20 } as CSSProperties }].map((b, i) => (
                <div key={i} style={{ position: "absolute", ...b.pos, background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 16px", boxShadow: SH2, minWidth: 110 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.g1 }}>{b.t}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{b.s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ETHANOL SPOTLIGHT */}
      <div style={{ background: `linear-gradient(135deg, ${C.g3}, ${C.g2})`, padding: "26px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 15% 50%, rgba(255,255,255,0.08) 0%, transparent 45%), radial-gradient(circle at 85% 50%, rgba(255,255,255,0.05) 0%, transparent 45%)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", position: "relative" }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Flame size={24} color="#fff" /></div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: C.accent2, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>Ethanol — Our Primary Kitchen Solution</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", lineHeight: 1.6 }}>
              <strong style={{ color: "#fff" }}>Bio-ethanol is the fastest, cleanest LPG replacement for any food service business.</strong> Instant ignition, zero soot, food-safe combustion, and available nationwide.
            </p>
          </div>
          <button onClick={() => go("compare")} style={{ padding: "10px 20px", borderRadius: R, border: "2px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, backdropFilter: "blur(8px)", whiteSpace: "nowrap" }}>
            See All Fuels <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* THREE PILLARS */}
      <Sec id="solutions" bg={C.gXL}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>How We Work</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Three Ways We Keep You Running</h2>
          <p style={{ fontSize: 16, color: C.muted, maxWidth: 500, margin: "0 auto" }}>Fuel delivery, system conversion, or AI guidance — choose what your business needs right now.</p>
        </div>
        <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          {[
            { icon: <Truck size={28} color={C.g3} />, num: "01", t: "Fuel Delivery", b: "Ethanol, CBG, CNG, methanol, biomass pellets — from verified Indian producers delivered to your site. Monthly contracts with guaranteed supply.", f: "Monthly supply contracts available" },
            { icon: <Wrench size={28} color={C.g3} />, num: "02", t: "72-Hour Conversion", b: "We convert your existing stoves, burners, and boilers — or install new systems. Ethanol conversions often done in under 24 hours. Minimal downtime.", f: "Existing + new systems supported" },
            { icon: <Sparkles size={28} color={C.g3} />, num: "03", t: "AI Energy Advisor", b: "Chat with our AI specialist about fuel options, compatibility, and next steps. Available 24/7. Ethanol-first recommendations for food service clients.", f: "Ask about ethanol suitability" },
          ].map((c, i) => (
            <div key={i} className="prod-card" style={{ ...card, padding: 0, overflow: "hidden" }}>
              <div style={{ height: 5, background: `linear-gradient(90deg, ${C.g4}, ${C.g2})` }} />
              <div style={{ padding: 28 }}>
                <div style={{ fontSize: 11, fontWeight: 900, color: C.muted, letterSpacing: 3, marginBottom: 18, textTransform: "uppercase" }}>{c.num}</div>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{c.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: C.g1, marginBottom: 10, letterSpacing: -0.3 }}>{c.t}</h3>
                <p style={{ fontSize: 14, color: C.body, lineHeight: 1.75, marginBottom: 14 }}>{c.b}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: C.g4 }}><CheckCircle size={13} color={C.g4} /> {c.f}</div>
              </div>
            </div>
          ))}
        </div>
      </Sec>

      {/* AI ADVISOR */}
      <Sec id="advisor">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>AI-Powered</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Your Free Energy Assessment</h2>
          <p style={{ fontSize: 16, color: C.muted, maxWidth: 500, margin: "0 auto" }}>Tell us your setup. Get an instant ethanol-first fuel recommendation — or open the AI Gas Specialist for a full conversation.</p>
        </div>
        <div className="grid2" style={{ display: "grid", gridTemplateColumns: aiResult || aiLoad ? "1fr 1fr" : "1fr", gap: 28, maxWidth: 960, margin: "0 auto" }}>
          <div style={{ ...card, padding: 32, borderTop: `4px solid ${C.g3}` }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label style={lbl}>Business Type</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Restaurant", "Hotel", "Factory", "Hospital", "Bakery", "Laundry"].map(t => <button key={t} onClick={() => setAiForm(d => ({ ...d, biz: t }))} style={pill(aiForm.biz === t)}>{t}</button>)}
                </div>
              </div>
              <div>
                <label style={lbl}>Current Fuel</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["LPG", "Diesel", "Furnace Oil", "Natural Gas", "Methanol"].map(f => <button key={f} onClick={() => setAiForm(d => ({ ...d, fuel: f }))} style={pill(aiForm.fuel === f)}>{f}</button>)}
                </div>
              </div>
              <div>
                <label style={lbl}>Monthly Cylinders: <strong style={{ color: C.g2 }}>{aiForm.vol}</strong></label>
                <input type="range" min="1" max="500" value={aiForm.vol} onChange={e => setAiForm(d => ({ ...d, vol: +e.target.value }))} style={{ width: "100%", accentColor: C.g4, cursor: "pointer" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.muted, marginTop: 4 }}><span>1</span><span>250</span><span>500</span></div>
              </div>
              <button className="btn-hover" onClick={runAssess} disabled={!aiForm.biz || !aiForm.fuel} style={{ ...btn1, width: "100%", justifyContent: "center", opacity: (!aiForm.biz || !aiForm.fuel) ? 0.4 : 1, transition: "all 0.2s" }}>
                <Sparkles size={16} /> Get Recommendation
              </button>
              <p style={{ fontSize: 12, color: C.muted, textAlign: "center" }}>Or open the AI Gas Specialist (bottom-right) for a full chat about fuels, compatibility, and supply planning.</p>
            </div>
          </div>
          {(aiLoad || aiResult) && (
            <div style={{ ...card, padding: 32, borderTop: `4px solid ${C.g4}` }}>
              {aiLoad ? (
                <div style={{ textAlign: "center", padding: "48px 24px" }}>
                  <div style={{ width: 44, height: 44, border: `3px solid ${C.gL}`, borderTopColor: C.g4, borderRadius: "50%", margin: "0 auto 20px", animation: "spin 0.8s linear infinite" }} />
                  <p style={{ fontSize: 16, fontWeight: 700, color: C.g1 }}>Analysing your setup…</p>
                  <p style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>Comparing fuel options for your business</p>
                </div>
              ) : aiResult && (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: C.gL, display: "flex", alignItems: "center", justifyContent: "center" }}><CheckCircle size={18} color={C.g4} /></div>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: C.g1 }}>Your Energy Assessment</h3>
                  </div>
                  {[{ l: "Recommended Fuel", v: aiResult.fuel, s: aiResult.why, big: true }, { l: "Alternatives", v: aiResult.alt, s: "", big: false }, { l: "Est. Monthly Savings", v: aiResult.save, s: "", big: false }, { l: "Conversion Timeline", v: aiResult.time, s: "", big: false }, { l: "Typical Payback", v: aiResult.payback, s: "", big: false }].map((r, i) => (
                    <div key={i} style={{ padding: "12px 0", borderBottom: i < 4 ? `1px solid ${C.border}` : "none" }}>
                      <div style={{ fontSize: 10, fontWeight: 800, color: C.muted, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 3 }}>{r.l}</div>
                      <div style={{ fontSize: r.big ? 19 : 15, fontWeight: 700, color: r.big ? C.g3 : C.g2 }}>{r.v}</div>
                      {r.s && <div style={{ fontSize: 12, color: C.body, marginTop: 4, lineHeight: 1.5 }}>{r.s}</div>}
                    </div>
                  ))}
                  <button onClick={() => go("contact")} style={{ ...btn1, marginTop: 20, width: "100%", justifyContent: "center" }}>Schedule Free Site Visit <ArrowRight size={15} /></button>
                </>
              )}
            </div>
          )}
        </div>
      </Sec>

      {/* PRODUCTS */}
      <Sec id="products" bg={C.gXL}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>Equipment & Conversions</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Real Systems for Real Businesses</h2>
          <p style={{ fontSize: 16, color: C.muted }}>Every system is configured to your exact site requirements.</p>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
          {["All", "Kitchen", "Industrial", "Conversion"].map(f => <button key={f} onClick={() => setProdCat(f)} style={pill(prodCat === f)}>{f}</button>)}
        </div>
        <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {prods.map((p, pi) => (
            <div key={pi} className="prod-card" style={{ ...card, overflow: "hidden", position: "relative" }}>
              {p.badge && <div style={{ position: "absolute", top: 14, right: 14, background: p.badge === "Most Popular" ? C.g3 : p.badge === "Best Savings" ? C.gold : C.g2, color: "#fff", fontSize: 9, fontWeight: 900, padding: "4px 10px", borderRadius: 20, letterSpacing: 1.5, zIndex: 1 }}>{p.badge.toUpperCase()}</div>}
              <div style={{ height: 110, background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.025) 12px, rgba(255,255,255,0.025) 24px)" }} />
                <div style={{ width: 60, height: 60, borderRadius: 16, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.12)" }}>
                  {p.icon}
                </div>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: C.muted, letterSpacing: 1.5, marginBottom: 6, textTransform: "uppercase" }}>{p.tag}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: C.g1, marginBottom: 8, letterSpacing: -0.2, lineHeight: 1.3 }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: C.body, lineHeight: 1.7 }}>{p.desc}</p>
                <button onClick={() => go("contact")} style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 700, color: C.g3, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  Get a Quote <ChevronRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Sec>

      {/* FUEL COMPARE */}
      <Sec id="compare">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>Fuel Intelligence</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Compare Your Options</h2>
          <p style={{ fontSize: 16, color: C.muted, maxWidth: 500, margin: "0 auto" }}>Every fuel has a best use case. Ethanol leads for kitchens. Our AI matches you to the right one.</p>
        </div>

        {/* Ethanol hero card */}
        <div style={{ ...card, borderTop: `4px solid ${C.g4}`, padding: 32, marginBottom: 20, background: `linear-gradient(135deg, ${C.gXL}, ${C.white})`, position: "relative" }}>
          <div style={{ position: "absolute", top: 16, right: 20, background: `linear-gradient(135deg, ${C.g3}, ${C.g4})`, color: "#fff", fontSize: 9, fontWeight: 900, padding: "4px 12px", borderRadius: 20, letterSpacing: 2 }}>⭐ RECOMMENDED FOR KITCHENS</div>
          <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
              <div style={{ width: 60, height: 60, borderRadius: 16, background: `linear-gradient(135deg, ${C.g3}, ${C.g4})`, display: "flex", alignItems: "center", justifyContent: "center" }}><Flame size={28} color="#fff" /></div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.g1, letterSpacing: -0.5 }}>Ethanol</div>
                <div style={{ fontSize: 12, color: C.muted }}>Bio-Ethanol · Primary Kitchen Fuel</div>
              </div>
            </div>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16 }}>
              {[{ l: "Flame Temp", v: "1,920°C" }, { l: "Typical Savings", v: "15–25%" }, { l: "Best For", v: "All Food Service" }, { l: "Safety", v: "High" }].map((s, i) => (
                <div key={i}><div style={{ fontSize: 10, fontWeight: 800, color: C.muted, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 3 }}>{s.l}</div><div style={{ fontSize: 16, fontWeight: 800, color: C.g2 }}>{s.v}</div></div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Zero soot & smoke", "Instant ignition", "Food-safe combustion", "No toxic byproducts", "Abundant Indian supply", "Works with existing burners"].map((t, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 20, background: C.gL, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600, color: C.g2 }}><CheckCircle size={11} color={C.g4} /> {t}</span>
            ))}
          </div>
        </div>

        {/* Other fuels */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
          {FUELS.slice(1).map((f, i) => (
            <button key={i} onClick={() => setFuelTab(i)} style={{ padding: "8px 18px", borderRadius: 40, border: `1.5px solid ${fuelTab === i ? C.g3 : C.border}`, background: fuelTab === i ? C.gL : C.white, color: fuelTab === i ? C.g2 : C.body, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6 }}>
              {f.icon} {f.name}
            </button>
          ))}
        </div>
        {(() => {
          const f = FUELS.slice(1)[fuelTab];
          return (
            <div style={{ ...card, padding: 28 }}>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{f.icon}</div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.g1, letterSpacing: -0.5, marginBottom: 2 }}>{f.full}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>Best for: {f.best}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 16, marginBottom: 16 }}>
                    {[{ l: "Calorific Value", v: f.cal }, { l: "Flame Temp", v: f.flame }, { l: "Savings", v: f.save }, { l: "Safety", v: f.safe }].map((s, j) => (
                      <div key={j}><div style={{ fontSize: 10, fontWeight: 800, color: C.muted, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 3 }}>{s.l}</div><div style={{ fontSize: 15, fontWeight: 700, color: C.g2 }}>{s.v}</div></div>
                    ))}
                  </div>
                  <p style={{ fontSize: 13, color: C.body, lineHeight: 1.7 }}>{f.pros}</p>
                </div>
              </div>
            </div>
          );
        })()}
      </Sec>

      {/* CONVERSION TABLE */}
      <Sec bg={C.gXL}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>Our Process</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Conversion Services</h2>
          <p style={{ fontSize: 16, color: C.muted }}>From assessment to ongoing fuel supply — we manage the entire transition.</p>
        </div>
        <div className="grid5" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16, marginBottom: 44 }}>
          {[{ n: "1", icon: <ClipboardList size={20} color={C.g2} />, t: "Assess", d: "Site visit & audit" }, { n: "2", icon: <Lightbulb size={20} color={C.g2} />, t: "Recommend", d: "Tailored fuel plan" }, { n: "3", icon: <Wrench size={20} color={C.g2} />, t: "Convert", d: "Install & calibrate" }, { n: "4", icon: <Truck size={20} color={C.g2} />, t: "Supply", d: "Monthly delivery" }, { n: "5", icon: <Headphones size={20} color={C.g2} />, t: "Support", d: "24/7 assistance" }].map((s, i) => (
            <div key={i} style={{ textAlign: "center", ...card, padding: "20px 12px" }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", position: "relative" }}>
                {s.icon}
                <span style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%", background: `linear-gradient(135deg, ${C.g4}, ${C.g2})`, color: "#fff", fontSize: 10, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.n}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.g1, marginBottom: 3 }}>{s.t}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{s.d}</div>
            </div>
          ))}
        </div>
        <div style={{ overflowX: "auto", borderRadius: R, border: `1px solid ${C.border}`, boxShadow: SH }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520, fontSize: 13 }}>
            <thead>
              <tr style={{ background: C.g1 }}>
                {["From", "To", "Best For", "Timeline", "Savings"].map(h => <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 10, fontWeight: 900, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: 1.5 }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {CONVERSIONS.map((c, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? C.gXL : C.white }}>
                  <td style={{ padding: "13px 16px", fontWeight: 600, color: C.g1 }}>{c.from}</td>
                  <td style={{ padding: "13px 16px", fontWeight: 800, color: C.g4 }}>{c.to}</td>
                  <td style={{ padding: "13px 16px", color: C.body }}>{c.best}</td>
                  <td style={{ padding: "13px 16px", color: C.body }}>{c.time}</td>
                  <td style={{ padding: "13px 16px", fontWeight: 800, color: C.g3 }}>{c.save}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      {/* TRUST */}
      <Sec>
        <div className="grid4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, textAlign: "center", marginBottom: 48 }}>
          {[{ n: "50+", l: "Businesses Served", icon: <Users size={20} color={C.g3} /> }, { n: "72 hrs", l: "Avg. Conversion", icon: <Clock size={20} color={C.g3} /> }, { n: "15–40%", l: "Fuel Cost Savings", icon: <TrendingDown size={20} color={C.g3} /> }, { n: "24/7", l: "Support Available", icon: <Headphones size={20} color={C.g3} /> }].map((s, i) => (
            <div key={i} style={{ ...card, padding: "24px 16px" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.g2, letterSpacing: -1, marginBottom: 4 }}>{s.n}</div>
              <div style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 680, margin: "0 auto", ...card, borderLeft: `4px solid ${C.gold}`, padding: 28 }}>
          <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>{[1,2,3,4,5].map(s => <Star key={s} size={16} color={C.gold} fill={C.gold} />)}</div>
          <p style={{ fontSize: 16, color: C.g1, fontStyle: "italic", lineHeight: 1.8, marginBottom: 14 }}>"We were days away from shutting our kitchen. Gas Shield converted our existing burners to ethanol in 48 hours. The food quality is identical — our customers genuinely cannot tell any difference. Our fuel bill dropped by 22%."</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🍽️</div>
            <div><div style={{ fontSize: 13, fontWeight: 700, color: C.g1 }}>Restaurant Owner, Koramangala</div><div style={{ fontSize: 11, color: C.muted }}>Bangalore · Switched to Ethanol, Nov 2025</div></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          {["🇮🇳 Made in India", "🔧 PESO-Aligned", "🌱 Clean Energy", "🛡️ FSSAI Safe Fuels"].map((b, i) => (
            <span key={i} style={{ padding: "7px 16px", borderRadius: 40, background: C.gXL, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 700, color: C.g2 }}>{b}</span>
          ))}
        </div>
      </Sec>

      {/* FAQ */}
      <Sec bg={C.gXL}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>Got Questions?</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, letterSpacing: -1 }}>Common Questions</h2>
        </div>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {FAQS.map((f, i) => (
            <div key={i} style={{ borderBottom: `1px solid ${C.border}` }}>
              <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: "100%", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 16 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: C.g1, lineHeight: 1.4 }}>{f.q}</span>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: faqOpen === i ? C.gL : C.gXL, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
                  {faqOpen === i ? <ChevronUp size={14} color={C.g3} /> : <ChevronDown size={14} color={C.muted} />}
                </div>
              </button>
              {faqOpen === i && <div style={{ padding: "0 0 20px", fontSize: 14, color: C.body, lineHeight: 1.8, maxWidth: 580 }}>{f.a}</div>}
            </div>
          ))}
        </div>
      </Sec>

      {/* CONTACT */}
      <Sec id="contact">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: C.g3, marginBottom: 10, textTransform: "uppercase" }}>Get In Touch</div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: C.g1, marginBottom: 12, letterSpacing: -1 }}>Let's Talk</h2>
          <p style={{ fontSize: 16, color: C.muted }}>No obligation. No pressure. Just a conversation about what's right for your business.</p>
        </div>
        <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, maxWidth: 960, margin: "0 auto" }}>
          <div style={{ ...card, padding: 32, borderTop: `4px solid ${C.g3}` }}>
            {formDone ? (
              <div style={{ textAlign: "center", padding: "48px 24px" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.gL, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><CheckCircle size={30} color={C.g4} /></div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: C.g1, marginBottom: 8 }}>Thank you!</h3>
                <p style={{ fontSize: 14, color: C.body, lineHeight: 1.7 }}>We'll call within 2–4 hours.<br />For immediate help: <strong style={{ color: C.g2 }}>+91 8147644747</strong></p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div><label style={lbl}>Your Name</label><input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={inp} placeholder="Ravi Kumar" /></div>
                <div><label style={lbl}>Business Name</label><input value={form.business} onChange={e => setForm(p => ({ ...p, business: e.target.value }))} style={inp} placeholder="Your restaurant or company" /></div>
                <div>
                  <label style={lbl}>Business Type</label>
                  <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} style={inp}>
                    <option value="">Select...</option>
                    {["Restaurant", "Hotel", "Factory", "Hospital", "Bakery", "Laundry", "Other"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label style={lbl}>How urgent?</label>
                  {["Need help this week", "Planning this month", "Exploring options"].map(u => (
                    <label key={u} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: C.body, marginBottom: 8 }}>
                      <input type="radio" name="urg" checked={form.urgency === u} onChange={() => setForm(p => ({ ...p, urgency: u }))} style={{ accentColor: C.g3 }} /> {u}
                    </label>
                  ))}
                </div>
                <button className="btn-hover" onClick={() => setFormDone(true)} style={{ ...btn1, width: "100%", justifyContent: "center", marginTop: 4, transition: "all 0.2s" }}>
                  Request Free Assessment <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[{ icon: <Phone size={20} color={C.g2} />, l: "Call Us", v: "+91 8147644747", s: "Mon–Sat, 8am–8pm" }, { icon: <MessageCircle size={20} color="#25D366" />, l: "WhatsApp", v: "+91 8147644747", s: "Quick response" }, { icon: <Mail size={20} color={C.g2} />, l: "Email", v: "operations@gasshieldsolutions.com", s: "Reply within 4 hours" }, { icon: <MapPin size={20} color={C.g2} />, l: "Office", v: "HP No.51(1), 5th Main Rd, 5th Block, Jayanagar, Bangalore - 560041", s: "Visit by appointment" }].map((c, i) => (
              <div key={i} style={{ ...card, padding: 18, display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: C.gXL, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.icon}</div>
                <div><div style={{ fontSize: 10, color: C.muted, fontWeight: 800, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 2 }}>{c.l}</div><div style={{ fontSize: 14, fontWeight: 700, color: C.g1, marginBottom: 2 }}>{c.v}</div><div style={{ fontSize: 11, color: C.muted }}>{c.s}</div></div>
              </div>
            ))}
          </div>
        </div>
      </Sec>

      {/* FOOTER */}
      <footer style={{ background: C.g1, padding: "56px 24px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="grid3" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <img src={LOGO} alt="Logo" style={{ width: 28, height: 28 }} />
                <span style={{ fontSize: 18, fontWeight: 900, color: "#fff", letterSpacing: -0.4 }}>Gas Shield Solutions</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,0.5)", maxWidth: 280, marginBottom: 16 }}>India's Alternative Energy Platform — helping commercial and industrial businesses transition cleanly from LPG to future fuels.</p>
              <div style={{ display: "flex", gap: 8 }}>
                {["🇮🇳 Indian", "🌱 Clean", "⚡ Fast"].map((b, i) => <span key={i} style={{ padding: "4px 10px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.12)", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>{b}</span>)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 900, color: "rgba(255,255,255,0.35)", letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 16 }}>Navigate</div>
              {nav.map(n => <div key={n.id} onClick={() => go(n.id)} style={{ fontSize: 13, marginBottom: 10, cursor: "pointer", color: "rgba(255,255,255,0.6)" }}>{n.l}</div>)}
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 900, color: "rgba(255,255,255,0.35)", letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 16 }}>Contact</div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>📞 +91 8147644747</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>✉️ operations@gasshieldsolutions.com</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>📍 Jayanagar, Bangalore 560041</p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2026 Gas Shield Solutions OPC Pvt Ltd</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: 5 }}><Globe size={11} /> www.gasshieldsolutions.com · Made in India 🇮🇳</span>
          </div>
        </div>
      </footer>

      {/* WHATSAPP */}
      <a href="https://wa.me/918147644747" target="_blank" rel="noopener noreferrer" style={{ position: "fixed", bottom: 24, right: 24, width: 52, height: 52, borderRadius: 14, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.4)", zIndex: 998, textDecoration: "none" }}>
        <MessageCircle size={22} color="#fff" fill="#fff" />
      </a>

      <AIGasSpecialistChat
        colors={{ primary: C.g4, secondary: C.g2, surface: C.gXL, text: C.g1, muted: C.muted, border: C.border, white: C.white }}
        radius={R}
      />

      {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ position: "fixed", bottom: 88, right: 88, width: 40, height: 40, borderRadius: 12, background: C.white, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 997, boxShadow: SH }}>
        <ArrowUp size={16} color={C.g2} />
      </button>}
    </div>
  );
}
