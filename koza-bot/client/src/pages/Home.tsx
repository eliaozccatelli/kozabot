/*
 * KOZA Bot — Home Page (Restructured)
 * Design: Minimalista Netlify + Tactical Board accents
 * Colors: #0d1117 bg, #1a7a3c pitch green, #f0c040 gold accent
 * Fonts: Barlow Condensed (headers), DM Sans (body), JetBrains Mono (data)
 */

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Brain,
  Zap,
  Database,
  TrendingUp,
  MessageCircle,
  ChevronRight,
  Activity,
  Shield,
  BarChart3,
  Clock,
  Star,
  ArrowRight,
  Code2,
  Layers,
  RefreshCw,
  HelpCircle,
  Share2,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Asset URLs (CDN - webdev lifecycle)
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522047373/58HUBtxnUNFWDvuP6Wuwtd/koza-hero-v2-4ASgruWcwmia5JSxcbeKqs.webp";
const MOCKUP_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522047373/58HUBtxnUNFWDvuP6Wuwtd/koza-phone-hero-transparent-6aBNEWatZGcH6WGEfzy9CX.webp";
const MOCKUP_CHAT = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522047373/58HUBtxnUNFWDvuP6Wuwtd/koza-mockup-phone-clean-5YjqsRgztDM8xBTvYphwBj.webp";
const MOCKUP_FLOW = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522047373/58HUBtxnUNFWDvuP6Wuwtd/koza-phone-mockup-flow-hR6SKH2XcxzQn6YJ7dp2cv.webp";
const GITHUB_REPO = "https://github.com/eliaozccatelli/koza-bot";

// FAQ data
const FAQ_ITEMS = [
  {
    question: "Come funziona il bot?",
    answer: "KOZA Bot analizza partite di calcio combinando intelligenza artificiale (Groq/Gemini), Machine Learning (RandomForest) e dati da multiple fonti. Invia il nome della partita e ricevi un'analisi completa con pronostico, probabilità e scommesse consigliate.",
  },
  {
    question: "Quali campionati supporta?",
    answer: "Il bot supporta i principali campionati europei: Serie A, Premier League, La Liga, Bundesliga, Ligue 1 e Champions League. Supporta anche altre competizioni internazionali. Se non trovi un campionato, contattami per aggiungerlo.",
  },
  {
    question: "Come inizio a usare il bot?",
    answer: "Semplicissimo: apri Telegram, cerca @Esiticalcistici_bot, avvia il bot e segui le istruzioni. Seleziona il giorno (Oggi/Domani/Dopodomani), il campionato, la partita e ricevi l'analisi istantaneamente.",
  },
  {
    question: "Quanto è accurato il bot?",
    answer: "Il bot combina il 75% di dati stagionali attuali con il 25% di modelli storici, raggiungendo un'accuratezza media del 55-60%. Non è una garanzia, ma un supporto decisionale basato su AI e dati reali.",
  },
  {
    question: "Il bot è gratuito?",
    answer: "Sì, KOZA Bot è completamente gratuito! È ancora in fase di sviluppo e voglio raccogliere feedback dagli utenti. In futuro potrebbe esserci una versione premium con funzionalità avanzate.",
  },
  {
    question: "Posso fidarmi delle scommesse consigliate?",
    answer: "Le scommesse sono suggerimenti basati su AI e dati, non garanzie. Usa il bot come strumento di supporto, non come certezza. Scommetti sempre responsabilmente e solo quello che puoi permetterti di perdere.",
  },
  {
    question: "Il bot funziona in tempo reale?",
    answer: "Sì! Il bot fornisce analisi pre-partita, aggiornamenti live durante la partita e recap finale con dati conclusivi. Riceverai notifiche automatiche per le partite che segui.",
  },
  {
    question: "Come contatto il supporto?",
    answer: "Puoi contattarmi direttamente su Telegram tramite il bot. Uso i feedback degli utenti per migliorare continuamente KOZA. Se trovi bug o hai suggerimenti, scrivimi pure!",
  },
];

// Animated counter hook
function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// Scroll reveal hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Mobile Menu Component
function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#features", label: "Funzionalità" },
    { href: "#how", label: "Come funziona" },
    { href: "#faq", label: "FAQ" },
    { href: "https://eliafolio-kn8fq4eb.manus.space/", label: "Chi l'ha fatto?", external: true },
  ];

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-[#8b949e] hover:text-white transition-colors"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="absolute top-14 left-0 right-0 bg-[#0d1117]/95 backdrop-blur-md border-b border-subtle">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`text-sm py-2 transition-colors ${
                  link.external
                    ? "text-[#f0c040] hover:text-white font-semibold"
                    : "text-[#8b949e] hover:text-white"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Share Button Component
function ShareButton() {
  const [copied, setCopied] = useState(false);
  const siteUrl = typeof window !== 'undefined' ? window.location.href : 'https://kozabot-ai-58hubtxn.manus.space/';
  const shareText = "Scopri KOZA Bot 🤖 - Analisi calcio con AI e Machine Learning su Telegram!";

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(siteUrl);
    const encodedText = encodeURIComponent(shareText);
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(siteUrl);
        setCopied(true);
        toast.success('Link copiato negli appunti!');
        setTimeout(() => setCopied(false), 2000);
        return;
    }

    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="inline-flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-md border border-[#30363d] hover:border-[#1a7a3c] text-[#8b949e] hover:text-[#f0c040] transition-all">
          <Share2 className="w-4 h-4 flex-shrink-0" />
          <span className="text-xs hidden sm:inline">Condividi</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 md:w-48 bg-[#161b22] border-[#30363d]">
        <DropdownMenuItem onClick={() => handleShare('whatsapp')} className="cursor-pointer hover:bg-[#0d1117]">
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.782 1.14l-.046.027-4.783-.791.804 4.606.036.057a9.9 9.9 0 001.476 4.529.9.9 0 00.12.141l2.996 2.996c1.211.667 2.72 1.048 4.35 1.048h.004c5.337 0 9.705-4.368 9.705-9.706 0-2.591-.965-5.029-2.717-6.862-1.752-1.833-4.191-2.84-6.742-2.84" />
          </svg>
          WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleShare('twitter')} className="cursor-pointer hover:bg-[#0d1117]">
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7a10.6 10.6 0 01-9.5 5M9 19c1 0 1-1 1-1" />
          </svg>
          Twitter/X
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleShare('facebook')} className="cursor-pointer hover:bg-[#0d1117]">
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleShare('copy')} className="cursor-pointer hover:bg-[#0d1117]">
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2 text-[#22a050]" />
              Copiato!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copia link
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0d1117]/95 backdrop-blur-md border-b border-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-14 md:h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-[#1a7a3c] flex items-center justify-center flex-shrink-0">
            <span
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "0.95rem" }}
              className="text-white leading-none"
            >
              K
            </span>
          </div>
          <span
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: "0.05em" }}
            className="text-white uppercase hidden sm:inline"
          >
            KOZA
            <span className="text-[#f0c040]"> Bot</span>
          </span>
          <span
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: "0.85rem", letterSpacing: "0.05em" }}
            className="text-white uppercase sm:hidden"
          >
            KOZA
          </span>
          <span className="koza-badge koza-badge-beta ml-1 md:ml-2 text-xs">Beta</span>
        </div>

        {/* Nav links - Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm text-[#8b949e] hover:text-white transition-colors">
            Funzionalità
          </a>
          <a href="#how" className="text-sm text-[#8b949e] hover:text-white transition-colors">
            Come funziona
          </a>
          <a href="#faq" className="text-sm text-[#8b949e] hover:text-white transition-colors">
            FAQ
          </a>
          <a href="https://eliafolio-kn8fq4eb.manus.space/" target="_blank" rel="noopener noreferrer" className="text-sm text-[#f0c040] hover:text-white transition-colors font-semibold">
            Chi l'ha fatto?
          </a>
        </div>

        {/* Mobile Menu */}
        <MobileMenu />

        {/* CTA + Share */}
        <div className="flex items-center gap-1.5 md:gap-3">
          <ShareButton />
          <a
            href="https://t.me/Esiticalcistici_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 rounded-md bg-[#1a7a3c] hover:bg-[#22a050] text-white text-xs md:text-sm font-medium transition-all duration-200 tg-pulse"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current flex-shrink-0">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
            <span className="hidden sm:inline">Prova su Telegram</span>
            <span className="sm:hidden">Telegram</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

// Hero Section (Minimalista)
function HeroSection() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const lines = useCountUp(6150, 1800, statsVisible);
  const engines = useCountUp(2, 800, statsVisible);
  const sources = useCountUp(3, 600, statsVisible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>


      {/* Main Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt="Football stadium with AI analytics overlay"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117] via-[#0d1117]/85 to-[#0d1117]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-[#0d1117]/30" />
      </div>

      {/* Pitch grid pattern overlay */}
      <div className="absolute inset-0 z-0 pitch-pattern opacity-30" />

      {/* Mockup Telefono Overlay */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 z-20 hidden lg:block w-2/5 max-w-md">
        <img
          src={MOCKUP_HERO}
          alt="KOZA Bot - Conference League matches"
          className="w-full drop-shadow-2xl filter brightness-110 contrast-110"
        />
      </div>

      <div className="container relative z-10 py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="koza-badge koza-badge-green">In sviluppo attivo</span>
            <span className="koza-badge koza-badge-beta">Beta</span>
          </div>

          <h1
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, lineHeight: 0.95 }}
            className="text-5xl md:text-6xl lg:text-7xl text-white uppercase mb-6"
          >
            Analisi
            <br />
            <span className="text-[#1a7a3c]" style={{ WebkitTextStroke: "1px #22a050" }}>
              Calcio
            </span>
            <br />
            <span className="text-[#f0c040]">con l'AI</span>
          </h1>

          <p
            className="text-lg text-[#8b949e] max-w-xl mb-10 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            KOZA è il bot Telegram che combina{" "}
            <span className="text-white font-medium">intelligenza artificiale</span> e{" "}
            <span className="text-white font-medium">Machine Learning</span> per analizzare
            partite di calcio pre-partita, live e post-partita.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a
              href="https://t.me/Esiticalcistici_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-md bg-[#1a7a3c] hover:bg-[#22a050] text-white font-semibold transition-all duration-200 tg-pulse"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", letterSpacing: "0.03em" }}
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              Apri su Telegram
            </a>
            <a
              href="#features"
              className="flex items-center gap-2 px-6 py-3 rounded-md border border-subtle text-[#8b949e] hover:text-white hover:border-[#1a7a3c] transition-all duration-200"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", letterSpacing: "0.03em" }}
            >
              Scopri le funzionalità
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="flex flex-wrap gap-8 md:gap-12">
            <div>
              <div
                className="text-3xl font-black text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {lines.toLocaleString()}
                <span className="text-[#f0c040]">+</span>
              </div>
              <div className="text-xs text-[#8b949e] uppercase tracking-wider mt-2">
                Righe di codice
              </div>
            </div>
            <div>
              <div
                className="text-3xl font-black text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {engines}
                <span className="text-[#f0c040]"> AI</span>
              </div>
              <div className="text-xs text-[#8b949e] uppercase tracking-wider mt-2">
                Engine con fallback
              </div>
            </div>
            <div>
              <div
                className="text-3xl font-black text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {sources}
                <span className="text-[#f0c040]"> fonti</span>
              </div>
              <div className="text-xs text-[#8b949e] uppercase tracking-wider mt-2">
                Dati in parallelo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

// Features Section (Card spaziose)
function FeaturesSection() {
  useScrollReveal();

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Doppio Engine AI",
      description: "Groq Llama 3.3 70B + Google Gemini con fallback automatico per massima affidabilità",
      badge: "AI",
      badgeType: "gold" as const,
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "ML Blend 75/25",
      description: "RandomForest combina il 75% di dati stagionali attuali con il 25% di modelli storici",
      badge: "ML",
      badgeType: "green" as const,
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "3 Fonti Dati",
      description: "API-Football, TheSportsDB e dati live per analisi complete e accurate",
      badge: "Data",
      badgeType: "blue" as const,
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Analisi Live",
      description: "Aggiornamenti in tempo reale durante la partita con statistiche live",
      badge: "Live",
      badgeType: "green" as const,
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Scommesse Consigliate",
      description: "Suggerimenti basati su AI: 1X2, Over/Under, Gol, e altre scommesse",
      badge: "Betting",
      badgeType: "gold" as const,
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Affidabilità",
      description: "Accuratezza media 55-60% con supporto decisionale basato su dati reali",
      badge: "Accuracy",
      badgeType: "blue" as const,
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0d1117]">
      <div className="container">
        <div className="mb-16">
          <h2
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
            className="text-4xl md:text-5xl text-white uppercase mb-4"
          >
            Funzionalità
          </h2>
          <p className="text-lg text-[#8b949e] max-w-2xl">
            KOZA Bot combina tecnologie avanzate per fornire analisi calcio precise e affidabili
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="reveal group p-8 rounded-lg border border-[#30363d] hover:border-[#1a7a3c] bg-[#161b22] hover:bg-[#0d1117] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-[#f0c040]">{feature.icon}</div>
                <span className={`koza-badge koza-badge-${feature.badgeType} text-xs`}>
                  {feature.badge}
                </span>
              </div>
              <h3
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
                className="text-xl text-white mb-3 uppercase"
              >
                {feature.title}
              </h3>
              <p className="text-[#8b949e] leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How it Works Section (Timeline elegante)
function HowItWorksSection() {
  useScrollReveal();

  const steps = [
    {
      number: "01",
      title: "Scegli la partita",
      description: "Apri il bot, seleziona il giorno (Oggi/Domani/Dopodomani), il campionato e la partita",
      icon: <MessageCircle className="w-5 h-5" />,
    },
    {
      number: "02",
      title: "Analisi AI",
      description: "KOZA analizza i dati con Groq/Gemini + RandomForest in tempo reale",
      icon: <Brain className="w-5 h-5" />,
    },
    {
      number: "03",
      title: "Ricevi il pronostico",
      description: "Ottieni probabilità, scommesse consigliate e analisi dettagliate della partita",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      number: "04",
      title: "Aggiornamenti live",
      description: "Ricevi notifiche e aggiornamenti durante la partita e recap finale",
      icon: <Activity className="w-5 h-5" />,
    },
  ];

  return (
    <section id="how" className="py-24 bg-[#161b22]">
      <div className="container">
        <div className="mb-16">
          <h2
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
            className="text-4xl md:text-5xl text-white uppercase mb-4"
          >
            Come funziona
          </h2>
          <p className="text-lg text-[#8b949e] max-w-2xl">
            4 semplici step per ottenere analisi calcio con AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="reveal">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-[#f0c040]">{step.icon}</div>
                  <span
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900 }}
                    className="text-2xl text-[#1a7a3c]"
                  >
                    {step.number}
                  </span>
                </div>
                <h3
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
                  className="text-lg text-white mb-3 uppercase"
                >
                  {step.title}
                </h3>
                <p className="text-[#8b949e] text-sm leading-relaxed flex-grow">
                  {step.description}
                </p>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block mt-6 pt-6 border-t border-[#30363d]">
                    <ArrowRight className="w-5 h-5 text-[#1a7a3c] opacity-50" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tech Stack Section
function TechStackSection() {
  useScrollReveal();

  const techs = [
    { name: "Groq Llama 3.3 70B", category: "AI" },
    { name: "Google Gemini", category: "AI" },
    { name: "RandomForest ML", category: "ML" },
    { name: "API-Football", category: "Data" },
    { name: "TheSportsDB", category: "Data" },
    { name: "Python", category: "Backend" },
    { name: "Telegram Bot API", category: "Platform" },
    { name: "FastAPI", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Docker", category: "DevOps" },
  ];

  return (
    <section id="tech" className="py-24 bg-[#161b22]">
      <div className="container">
        <div className="mb-16">
          <h2
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
            className="text-4xl md:text-5xl text-white uppercase mb-4"
          >
            Stack Tecnologico
          </h2>
          <p className="text-lg text-[#8b949e] max-w-2xl">
            Tecnologie moderne per analisi calcio accurate e veloci
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techs.map((tech, idx) => (
            <div
              key={idx}
              className="reveal p-4 rounded-lg border border-[#30363d] bg-[#0d1117] hover:border-[#1a7a3c] transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">{tech.name}</span>
                <span className={`koza-badge koza-badge-${
                  tech.category === "AI" ? "gold" : tech.category === "Data" ? "blue" : "green"
                } text-xs`}>
                  {tech.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  useScrollReveal();

  return (
    <section id="faq" className="py-24 bg-[#0d1117]">
      <div className="container">
        <div className="mb-16">
          <h2
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
            className="text-4xl md:text-5xl text-white uppercase mb-4"
          >
            Domande Frequenti
          </h2>
          <p className="text-lg text-[#8b949e] max-w-2xl">
            Risposte alle domande più comuni su KOZA Bot
          </p>
        </div>

        <div className="reveal max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-[#30363d]">
                <AccordionTrigger className="text-left hover:text-[#f0c040] transition-colors">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-[#f0c040] flex-shrink-0 mt-0.5" />
                    <span className="text-white font-medium">{item.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-[#8b949e] pl-8">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-8 p-4 rounded-lg border border-[#30363d] bg-[#161b22]">
            <p className="text-[#8b949e] text-sm">
              Non trovi la risposta? Contattami direttamente su{" "}
              <a
                href="https://t.me/Esiticalcistici_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f0c040] hover:text-white transition-colors font-semibold"
              >
                Telegram
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-20 bg-[#161b22] border-t border-[#30363d]">
      <div className="container text-center">
        <h2
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
          className="text-3xl md:text-4xl text-white uppercase mb-6"
        >
          Pronto a provare KOZA Bot?
        </h2>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
          Scopri come l'AI può aiutarti a fare scelte più consapevoli sulle scommesse calcio
        </p>
        <a
          href="https://t.me/Esiticalcistici_bot"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-[#1a7a3c] hover:bg-[#22a050] text-white font-semibold transition-all duration-200 tg-pulse"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.1rem", letterSpacing: "0.03em" }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
          Apri il Bot su Telegram
        </a>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 bg-[#0d1117] border-t border-[#30363d]">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-[#1a7a3c] flex items-center justify-center">
              <span
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900 }}
                className="text-white text-sm"
              >
                K
              </span>
            </div>
            <span
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800 }}
              className="text-white uppercase"
            >
              KOZA <span className="text-[#f0c040]">Bot</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://t.me/Esiticalcistici_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b949e] hover:text-[#f0c040] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b949e] hover:text-[#f0c040] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>

          <p className="text-[#8b949e] text-sm text-center md:text-right">
            © 2026 KOZA Bot. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Home Component
export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TechStackSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
