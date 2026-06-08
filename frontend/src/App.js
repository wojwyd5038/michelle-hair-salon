import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, MessageCircle, ChevronDown, Menu, X } from "lucide-react";
import { Toaster } from "sonner";
import "@/i18n";
import { LOGO, SALON_PHOTOS, ENTRANCE, ALESIA_PORTRAIT, HAIR_RESULTS, VIDEOS, REVIEWS } from "@/assets";
import BookingDialog from "@/components/BookingDialog";

const PHONE_PRIMARY = "+48518829911";
const PHONE_DISPLAY = "518 829 911";
const PHONE_SECONDARY_DISPLAY = "793 392 944";
const INSTAGRAM_URL = "https://instagram.com/_michellehairsalon";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100067350722349";
const WHATSAPP_URL = `https://wa.me/48518829911`;
const ADDRESS = "Złotoryjska 134/2, 59-220 Legnica";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Michelle Hair Salon, " + ADDRESS)}`;

const LANGS = [
  { code: "pl", label: "PL" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "ua", label: "UA" },
];

const fadeIn = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.8, ease: [0.2, 0, 0.2, 1] } };

function Navbar({ onBook, lang, setLang }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "services", label: t("nav.services") },
    { id: "expert", label: t("nav.expert") },
    { id: "gallery", label: t("nav.gallery") },
    { id: "reviews", label: t("nav.reviews") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "bg-[#F8F5F2]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.04)]" : "bg-transparent"}`} data-testid="navbar">
      <div className="container-mhs flex items-center justify-between py-4 md:py-5">
        <a href="#top" className="flex items-center gap-3" data-testid="nav-logo">
          <img src={LOGO} alt="Michelle Hair Salon" className="h-10 md:h-12 w-auto object-contain" />
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="text-xs tracking-[0.18em] uppercase font-medium text-[#2A2A2A] hover:text-[#B67C52] transition-colors" data-testid={`nav-link-${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center pr-3 mr-3 border-r border-[#2A2A2A]/15">
            {LANGS.map((L) => (
              <button key={L.code} onClick={() => setLang(L.code)} className={`lang-pill ${lang === L.code ? "active" : ""}`} data-testid={`lang-${L.code}`}>{L.label}</button>
            ))}
          </div>
          <button onClick={onBook} className="btn-primary" data-testid="nav-book-btn">{t("nav.book")}</button>
        </div>
        <button className="lg:hidden text-[#2A2A2A]" onClick={() => setOpen(!open)} data-testid="nav-mobile-toggle" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-[#F8F5F2] border-t border-[#2A2A2A]/8 px-6 py-6 fade-up">
          <nav className="flex flex-col gap-5">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="text-sm tracking-[0.18em] uppercase font-medium text-[#2A2A2A]">{l.label}</a>
            ))}
          </nav>
          <div className="flex gap-2 mt-6 pt-6 border-t border-[#2A2A2A]/10">
            {LANGS.map((L) => (
              <button key={L.code} onClick={() => { setLang(L.code); }} className={`lang-pill ${lang === L.code ? "active" : ""}`} data-testid={`lang-mobile-${L.code}`}>{L.label}</button>
            ))}
          </div>
          <button onClick={() => { onBook(); setOpen(false); }} className="btn-primary w-full justify-center mt-5" data-testid="nav-book-btn-mobile">{t("nav.book")}</button>
        </div>
      )}
    </header>
  );
}

function Hero({ onBook }) {
  const { t } = useTranslation();
  return (
    <section id="top" className="relative h-screen min-h-[680px] overflow-hidden flex items-center" data-testid="hero">
      <video className="hero-video" autoPlay muted loop playsInline poster={SALON_PHOTOS[0]}>
        <source src={VIDEOS[2]} type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="container-mhs relative z-10 text-[#F8F5F2]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0, 0.2, 1] }} className="max-w-3xl">
          <span className="eyebrow !text-[#D8B28C]">{t("hero.eyebrow")}</span>
          <h1 className="font-serif !text-[#F8F5F2] text-5xl sm:text-6xl md:text-7xl lg:text-[88px] mt-5 mb-6">{t("hero.title")}</h1>
          <p className="text-base md:text-lg text-[#F8F5F2]/85 max-w-xl leading-relaxed mb-10">{t("hero.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={onBook} className="btn-light" data-testid="hero-book-btn">{t("hero.cta1")}</button>
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-outline !text-[#F8F5F2] !border-[#F8F5F2]/60 hover:!bg-[#F8F5F2] hover:!text-[#2A2A2A]" data-testid="hero-call-btn">
              <Phone size={14} /> {t("hero.cta2")}
            </a>
          </div>
          <div className="mt-14 flex flex-col md:flex-row gap-5 md:gap-8 text-xs tracking-[0.18em] uppercase text-[#F8F5F2]/80">
            <span className="flex items-center gap-2"><span className="stars">★★★★★</span> {t("hero.trust1")}</span>
            <span className="hidden md:inline"><span className="divider-dot"/></span>
            <span>{t("hero.trust2")}</span>
            <span className="hidden md:inline"><span className="divider-dot"/></span>
            <span>{t("hero.trust3")}</span>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F8F5F2]/80 animate-bounce z-10"><ChevronDown size={22} /></div>
    </section>
  );
}

function Why() {
  const { t } = useTranslation();
  const cards = [
    { k: "c1", img: HAIR_RESULTS[0] },
    { k: "c2", img: HAIR_RESULTS[1] },
    { k: "c3", img: HAIR_RESULTS[3] },
  ];
  return (
    <section className="section bg-[#F8F5F2]" id="why" data-testid="why-section">
      <div className="container-mhs">
        <motion.div {...fadeIn} className="max-w-2xl mb-16 md:mb-20">
          <span className="eyebrow">Michelle</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4">{t("why.title")}</h2>
          <p className="text-base text-[#666] mt-4">{t("why.subtitle")}</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {cards.map((c, i) => (
            <motion.div key={c.k} {...fadeIn} transition={{ duration: 0.8, delay: i * 0.12 }} className="card-elegant" data-testid={`why-card-${c.k}`}>
              <div className="aspect-[4/5] overflow-hidden">
                <img src={c.img} alt="" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="p-7 md:p-9">
                <span className="eyebrow">0{i + 1}</span>
                <h3 className="text-2xl md:text-[28px] mt-3 mb-3">{t(`why.${c.k}t`)}</h3>
                <p className="text-sm leading-relaxed">{t(`why.${c.k}d`)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Expert({ onBook }) {
  const { t } = useTranslation();
  const items = ["b1", "b2", "b3", "b4"];
  return (
    <section id="expert" className="section bg-[#2A2A2A] text-[#F8F5F2]" data-testid="expert-section">
      <div className="container-mhs grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <motion.div {...fadeIn} className="order-2 md:order-1">
          <div className="aspect-[4/5] overflow-hidden bg-[#1a1a1a]">
            <img src={ALESIA_PORTRAIT} alt="Alesia Wydra" className="w-full h-full object-cover" />
          </div>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.8, delay: 0.15 }} className="order-1 md:order-2">
          <span className="eyebrow !text-[#D8B28C]">{t("expert.eyebrow")}</span>
          <h2 className="!text-[#F8F5F2] text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">{t("expert.title")}</h2>
          <p className="text-[#F8F5F2]/75 leading-relaxed mb-3">{t("expert.body")}</p>
          <p className="text-sm text-[#D8B28C] mb-8 italic">— Alesia Wydra</p>
          <ul className="space-y-3 mb-10">
            {items.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[#F8F5F2]/90">
                <span className="text-[#B67C52] mt-1">✓</span>
                <span className="text-sm">{t(`expert.${b}`)}</span>
              </li>
            ))}
          </ul>
          <button onClick={onBook} className="btn-light" data-testid="expert-book-btn">{t("expert.cta")}</button>
        </motion.div>
      </div>
    </section>
  );
}

function Services({ onBook }) {
  const { t } = useTranslation();
  const services = [
    { k: "s1", img: HAIR_RESULTS[2] },
    { k: "s2", img: HAIR_RESULTS[0] },
    { k: "s3", img: HAIR_RESULTS[3] },
    { k: "s4", img: SALON_PHOTOS[1] },
  ];
  return (
    <section id="services" className="section bg-[#F8F5F2]" data-testid="services-section">
      <div className="container-mhs">
        <motion.div {...fadeIn} className="max-w-2xl mb-16">
          <span className="eyebrow">{t("services.title")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4">{t("services.title")}</h2>
          <p className="text-base text-[#666] mt-4">{t("services.subtitle")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((s, i) => (
            <motion.div key={s.k} {...fadeIn} transition={{ duration: 0.8, delay: i * 0.08 }} className="card-elegant group" data-testid={`service-card-${s.k}`}>
              <div className="grid grid-cols-5">
                <div className="col-span-2 aspect-square overflow-hidden">
                  <img src={s.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="col-span-3 p-7 md:p-9 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-[26px] mb-3">{t(`services.${s.k}t`)}</h3>
                  <p className="text-sm leading-relaxed mb-5">{t(`services.${s.k}d`)}</p>
                  <button onClick={() => onBook(t(`services.${s.k}t`))} className="text-xs tracking-[0.18em] uppercase font-medium text-[#B67C52] hover:text-[#2A2A2A] transition-colors self-start flex items-center gap-2" data-testid={`service-book-${s.k}`}>
                    {t("services.book")} <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const items = [
    { type: "img", src: HAIR_RESULTS[0], cat: "color" },
    { type: "img", src: HAIR_RESULTS[1], cat: "color" },
    { type: "vid", src: VIDEOS[0], cat: "video" },
    { type: "img", src: HAIR_RESULTS[2], cat: "color" },
    { type: "img", src: SALON_PHOTOS[0], cat: "salon" },
    { type: "vid", src: VIDEOS[1], cat: "video" },
    { type: "img", src: HAIR_RESULTS[3], cat: "color" },
    { type: "img", src: SALON_PHOTOS[1], cat: "salon" },
    { type: "vid", src: VIDEOS[3], cat: "video" },
    { type: "img", src: ENTRANCE, cat: "salon" },
  ];
  const visible = filter === "all" ? items : items.filter((i) => i.cat === filter);
  const tabs = [{ id: "all", l: t("gallery.all") }, { id: "color", l: t("gallery.color") }, { id: "salon", l: t("gallery.salon") }, { id: "video", l: t("gallery.video") }];

  return (
    <section id="gallery" className="section bg-white" data-testid="gallery-section">
      <div className="container-mhs">
        <motion.div {...fadeIn} className="max-w-2xl mb-12">
          <span className="eyebrow">{t("gallery.title")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4">{t("gallery.title")}</h2>
          <p className="text-base text-[#666] mt-4">{t("gallery.subtitle")}</p>
        </motion.div>
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setFilter(tab.id)} className={`px-5 py-2 text-xs tracking-[0.18em] uppercase font-medium transition-all ${filter === tab.id ? "bg-[#2A2A2A] text-[#F8F5F2]" : "bg-[#F8F5F2] text-[#2A2A2A] hover:bg-[#D8B28C]/40"}`} data-testid={`gallery-filter-${tab.id}`}>
              {tab.l}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {visible.map((it, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: idx * 0.04 }} className={`gal-item aspect-[3/4] ${idx % 5 === 0 ? "md:row-span-2 md:aspect-[3/8]" : ""}`} data-testid={`gallery-item-${idx}`}>
              {it.type === "img" ? (
                <img src={it.src} alt="" loading="lazy" />
              ) : (
                <video src={it.src} muted loop playsInline autoPlay />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const { t, i18n } = useTranslation();
  return (
    <section id="reviews" className="section bg-[#F8F5F2]" data-testid="reviews-section">
      <div className="container-mhs">
        <motion.div {...fadeIn} className="max-w-2xl mb-16">
          <span className="eyebrow">{t("nav.reviews")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4">{t("reviews.title")}</h2>
          <p className="text-base text-[#666] mt-4">{t("reviews.subtitle")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {REVIEWS.map((r, i) => (
            <motion.div key={r.name} {...fadeIn} transition={{ duration: 0.7, delay: i * 0.08 }} className="bg-white p-8 md:p-9 border border-[#2A2A2A]/8" data-testid={`review-card-${i}`}>
              <div className="stars mb-5">★★★★★</div>
              <p className="text-[15px] leading-relaxed text-[#444] mb-6 font-serif italic">"{r[`text_${i18n.language}`] || r.text_pl}"</p>
              <p className="text-xs tracking-[0.18em] uppercase font-medium text-[#B67C52]">— {r.name}</p>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 pt-12 border-t border-[#2A2A2A]/10 text-center">
          {["stats1", "stats2", "stats3"].map((k, i) => (
            <div key={k} className="font-serif text-2xl md:text-3xl text-[#2A2A2A]" data-testid={`stats-${i}`}>{t(`reviews.${k}`)}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ onBook }) {
  const { t } = useTranslation();
  return (
    <section className="section relative overflow-hidden" data-testid="cta-section">
      <img src={SALON_PHOTOS[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[#2A2A2A]/75" />
      <div className="container-mhs relative z-10 text-center text-[#F8F5F2] max-w-3xl mx-auto">
        <motion.div {...fadeIn}>
          <span className="eyebrow !text-[#D8B28C]">Michelle Hair Salon</span>
          <h2 className="!text-[#F8F5F2] text-4xl md:text-5xl lg:text-[64px] mt-5 mb-6">{t("cta.title")}</h2>
          <p className="text-[#F8F5F2]/80 text-base md:text-lg mb-10 max-w-xl mx-auto">{t("cta.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={onBook} className="btn-light" data-testid="cta-book-btn">{t("cta.btn")}</button>
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-outline !text-[#F8F5F2] !border-[#F8F5F2]/60 hover:!bg-[#F8F5F2] hover:!text-[#2A2A2A]" data-testid="cta-call-btn">
              <Phone size={14} /> {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useTranslation();
  return (
    <section id="contact" className="section bg-white" data-testid="contact-section">
      <div className="container-mhs grid md:grid-cols-2 gap-12 md:gap-20">
        <motion.div {...fadeIn}>
          <span className="eyebrow">{t("contact.title")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mt-4 mb-10">{t("contact.title")}</h2>
          <div className="space-y-7">
            <div className="flex gap-4">
              <MapPin className="text-[#B67C52] mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#666] mb-1">Michelle Hair Salon</p>
                <p className="text-[#2A2A2A]">{t("contact.address")}</p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-xs tracking-[0.18em] uppercase text-[#B67C52] hover:text-[#2A2A2A] transition-colors mt-2 inline-block" data-testid="directions-link">
                  {t("contact.directions")} →
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-[#B67C52] mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#666] mb-1">{t("contact.phone")}</p>
                <a href={`tel:${PHONE_PRIMARY}`} className="block text-[#2A2A2A] hover:text-[#B67C52] transition-colors" data-testid="phone-primary">{PHONE_DISPLAY}</a>
                <a href="tel:+48793392944" className="block text-[#2A2A2A] hover:text-[#B67C52] transition-colors" data-testid="phone-secondary">{PHONE_SECONDARY_DISPLAY}</a>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-[#B67C52] mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#666] mb-1">{t("contact.hours")}</p>
                <p className="text-[#2A2A2A] whitespace-pre-line text-sm leading-relaxed">{t("contact.hoursVal")}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="text-[#B67C52] mt-1 flex-shrink-0" size={20} />
              <div>
                <a href="mailto:kontakt@michellehairsalon.pl" className="text-[#2A2A2A] hover:text-[#B67C52] transition-colors" data-testid="email-link">kontakt@michellehairsalon.pl</a>
              </div>
            </div>
            <div className="pt-6 border-t border-[#2A2A2A]/10">
              <p className="text-xs tracking-[0.18em] uppercase text-[#666] mb-4">{t("contact.follow")}</p>
              <div className="flex gap-3">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-[#2A2A2A]/20 flex items-center justify-center text-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F8F5F2] transition-colors" data-testid="instagram-link" aria-label="Instagram"><Instagram size={18} /></a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-[#2A2A2A]/20 flex items-center justify-center text-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F8F5F2] transition-colors" data-testid="facebook-link" aria-label="Facebook"><Facebook size={18} /></a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-[#2A2A2A]/20 flex items-center justify-center text-[#2A2A2A] hover:bg-[#2A2A2A] hover:text-[#F8F5F2] transition-colors" data-testid="whatsapp-link" aria-label="WhatsApp"><MessageCircle size={18} /></a>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div {...fadeIn} transition={{ duration: 0.8, delay: 0.15 }} className="h-[480px] md:h-full min-h-[420px] border border-[#2A2A2A]/10">
          <iframe
            title="map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full"
            style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
            loading="lazy"
            data-testid="contact-map"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-[#2A2A2A] text-[#F8F5F2]/70 py-10" data-testid="footer">
      <div className="container-mhs flex flex-col md:flex-row items-center justify-between gap-5">
        <img src={LOGO} alt="Michelle" className="h-10 brightness-0 invert opacity-90" />
        <p className="text-xs tracking-[0.18em] uppercase">{t("footer.tagline")}</p>
        <p className="text-xs tracking-[0.18em] uppercase">© {new Date().getFullYear()} Michelle Hair Salon. {t("footer.rights")}</p>
      </div>
    </footer>
  );
}

function Floating({ onBook }) {
  return (
    <>
      <a href={`tel:${PHONE_PRIMARY}`} className="fab bg-[#2A2A2A] text-[#F8F5F2] hover:bg-[#B67C52]" style={{ bottom: 24, left: 24 }} data-testid="fab-call" aria-label="Call">
        <Phone size={20} />
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="fab bg-[#25D366] text-white hover:bg-[#1ebe57]" style={{ bottom: 24, right: 24 }} data-testid="fab-whatsapp" aria-label="WhatsApp">
        <MessageCircle size={22} />
      </a>
      <button onClick={onBook} className="fab bg-[#B67C52] text-[#F8F5F2] hover:bg-[#2A2A2A] lg:hidden text-[10px] tracking-[0.18em] uppercase font-medium px-0" style={{ bottom: 92, right: 24, width: 56, height: 56 }} data-testid="fab-book" aria-label="Book">
        <span className="text-center leading-tight px-1">BOOK</span>
      </button>
    </>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");
  const [lang, setLangState] = useState(typeof window !== "undefined" ? (localStorage.getItem("mhs-lang") || "pl") : "pl");
  const { i18n } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(lang);
    if (typeof window !== "undefined") localStorage.setItem("mhs-lang", lang);
    document.documentElement.lang = lang;
  }, [lang, i18n]);

  const openBook = (service) => {
    setDefaultService(typeof service === "string" ? service : "");
    setOpen(true);
  };

  return (
    <div className="App min-h-screen bg-[#F8F5F2]" data-testid="app-root">
      <Navbar onBook={openBook} lang={lang} setLang={setLangState} />
      <Hero onBook={openBook} />
      <Why />
      <Expert onBook={openBook} />
      <Services onBook={openBook} />
      <Gallery />
      <Reviews />
      <CTA onBook={openBook} />
      <Contact />
      <Footer />
      <Floating onBook={openBook} />
      <BookingDialog open={open} onClose={() => setOpen(false)} defaultService={defaultService} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
