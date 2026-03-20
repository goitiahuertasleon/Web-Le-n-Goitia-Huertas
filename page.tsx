"use client";

import { useState, useRef, FormEvent, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, Variants } from 'framer-motion';
// Importamos los iconos de Lucide
import { Instagram, Music2, Send, Mail } from 'lucide-react';

// --- ICONO SPOTIFY (SVG Personalizado para máxima fidelidad) ---
const SpotifyIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.3.1-.7-.1-.8-.4s.1-.7.4-.8c4.1-1 7.5-.5 10.4 1.2.3.2.4.5.2.8zm1.5-3.3c-.3.4-.8.5-1.2.3-2.8-1.7-7.1-2.2-10.5-1.2-.4.1-.9-.1-1-.5s.1-.9.5-1c4-1.2 8.6-.7 11.9 1.4.4.2.5.7.3 1zm.1-3.4C15.2 8.3 8.7 8 5 9.2c-.5.2-1.1-.1-1.3-.6-.2-.5.1-1.1.6-1.3 4.3-1.3 11.4-1 16 1.8.5.3.6.9.3 1.4-.3.5-.9.7-1.5.1z"/>
  </svg>
);

// --- VARIANTES DE ANIMACIÓN ---
const scaleInUp: Variants = {
  initial: { opacity: 0, y: 50, scale: 0.9, rotateX: -10 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    rotateX: 0,
    transition: { duration: 1, ease: [0.6, 0.05, -0.01, 0.9] } 
  }
};

const staggerChildren: Variants = {
  animate: { transition: { staggerChildren: 0.15 } }
};

const textReveal: Variants = {
  initial: { y: "100%" },
  animate: { 
    y: 0,
    transition: { duration: 0.8, ease: [0.6, 0.01, -0.05, 0.9] }
  }
};

const cardHover: Variants = {
  rest: { scale: 1, y: 0, boxShadow: "0px 0px 0px rgba(29, 185, 84, 0)" },
  hover: { 
    scale: 1.03, 
    y: -10, 
    boxShadow: "0px 10px 30px rgba(29, 185, 84, 0.3)",
    transition: { duration: 0.4, ease: "circOut" }
  }
};

const magneticButton: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.05 },
  tap: { scale: 0.95 }
};

// --- INTERFACE PARA EL CONTENIDO ---
interface ContentItem {
  id: number;
  title: string;
  tag: 'NEWS' | 'TOUR';
  description: string;
  tourDate?: string;
  tourTime?: string;
  tourLocation?: string;
  fileUrl?: string;
  createdAt: string;
}

export default function Home() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [status, setStatus] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [content, setContent] = useState<ContentItem[]>([]);
  
  const heroRef = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/contacto/admin/news');
        if (res.ok) {
          const data = await res.json();
          setContent(Array.isArray(data) ? data : []);
        }
      } catch (e) { 
        console.error("Error al cargar datos del panel"); 
      }
    };
    loadData();
  }, []);

  const tourItems = content.filter(item => item.tag === "TOUR");
  const newsItemsFromAdmin = content.filter(item => item.tag === "NEWS");

  const scrollToNewsletter = () => {
    newsletterRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = {
    instagram: "https://www.instagram.com/leongoitiahuertas?igsh=NTZkbGNuM2s4bm9j&utm_source=qr",
    tiktok: "https://www.tiktok.com/@leongoitiahuertas",
    spotify: "https://open.spotify.com/intl-es/artist/1Aba3XSg2F1bcVIDuhisw6?si=eyqTXN9dSL-eME4fWBmtxA"
  };

  const t = {
    es: {
      nav: ['Inicio', 'Novedades', 'Música', 'Bio', 'Contacto'],
      listen: 'Escuchar',
      sub: 'Artista & Compositor',
      news: 'Novedades',
      lucyTitle: 'La Lucy',
      lucyDesc: 'Mi nuevo single ya está aquí para romper moldes. "La Lucy" es una apuesta enérgica y totalmente en inglés que explora sonidos modernos y vibrantes. Es una canción animada, diseñada para el movimiento y con una producción internacional que marca mi nueva dirección artística.',
      lucyTag: 'Fresh Release',
      lucyStatus: 'Ya Disponible',
      albumTitle: 'Segundo Álbum En Camino',
      albumDesc: 'El proceso creativo no se detiene. Muy pronto podré compartir con vosotros mi segundo álbum de estudio. Un proyecto donde cada letra en inglés y cada melodía han sido cuidas al detalle.',
      music: 'Música & Visuales',
      bio: 'Biografía',
      bioP1: 'León Goitia es un artista madrileño que ha hecho de la música su centro de gravedad. Su proyecto de pop internacional cantado íntegramente en inglés busca conectar historias sin fronteras.',
      bioP2: 'Sus composiciones beben de la honestidad de referentes como Alex Warren, centrándose en la familia, el amor y el peso de las pérdidas.',
      bioP3: 'Actualmente en el estudio dando forma a su segundo álbum.',
      bioBtn: ['[+ Leer biografía completa]', '[- Leer menos]'],
      contact: 'Contacto',
      form: ['Nombre', 'Tu mensaje', 'Enviar Mensaje', 'Enviando...'],
      newsSub: 'Únete al círculo de León',
      newsDesc: 'Recibe noticias exclusivas y adelantos directamente en tu email.',
      newsInp: 'Tu mejor email',
      newsBtn: 'Suscribirse'
    },
    en: {
      nav: ['Home', 'News', 'Music', 'Bio', 'Contact'],
      listen: 'Listen',
      sub: 'Artist & Songwriter',
      news: 'Latest News',
      lucyTitle: 'La Lucy',
      lucyDesc: 'My new single is here to break the mold. "La Lucy" is an energetic track sung entirely in English, exploring modern and vibrant sounds. It is an upbeat song, designed for movement and featuring international production that marks my new artistic direction.',
      lucyTag: 'Fresh Release',
      lucyStatus: 'Out Now',
      albumTitle: 'Second Album Coming Soon',
      albumDesc: 'The creative process never stops. Very soon I will share my second studio album with you. A project where every English lyric and melody has been crafted with the utmost detail.',
      music: 'Music & Visuals',
      bio: 'Biography',
      bioP1: 'León Goitia is a Madrid-based artist who has made music his center of gravity. His international pop project, sung entirely in English, seeks to connect stories across borders.',
      bioP2: 'His compositions draw from the honesty of influences like Alex Warren, focusing on family, love, and the weight of loss.',
      bioP3: 'Currently in the studio shaping his second album.',
      bioBtn: ['[+ Read full biography]', '[- Read less]'],
      contact: 'Contact',
      form: ['Name', 'Your message', 'Send Message', 'Sending...'],
      newsSub: "Join León's Inner Circle",
      newsDesc: 'Receive exclusive news and previews directly in your inbox.',
      newsInp: 'Your best email',
      newsBtn: 'Subscribe'
    }
  }[lang];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(t.form[3]);
    const target = e.currentTarget;
    const formData = {
      name: (target.elements.namedItem('name') as HTMLInputElement).value,
      email: (target.elements.namedItem('email') as HTMLInputElement).value,
      message: (target.elements.namedItem('message') as HTMLTextAreaElement).value,
      type: 'contact'
    };
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) { setStatus("¡Enviado!"); target.reset(); }
    } catch (error) { setStatus("Error"); }
    setTimeout(() => setStatus(""), 5000);
  };

  const handleNewsletter = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterStatus("¡Dentro!");
    const target = e.currentTarget;
    const email = (target.elements.namedItem('email') as HTMLInputElement).value;
    try {
      await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type: 'newsletter' }),
      });
    } catch (error) {}
    target.reset();
    setTimeout(() => setNewsletterStatus(""), 5000);
  };

  return (
    <div className="bg-black text-white selection:bg-green-500 selection:text-black min-h-screen font-sans scroll-smooth overflow-x-hidden">
      
      {/* --- NAV --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.a href="#inicio" className="text-xl font-black uppercase tracking-tighter italic hover:text-green-500 transition-colors" whileHover={{ scale: 1.05 }}>León Goitia</motion.a>
          <ul className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            {t.nav.map((item, i) => (
              <motion.li key={item} whileHover={{ y: -2, textShadow: "0px 0px 8px rgb(255,255,255)" }}>
                <a href={`#${['inicio', 'novedades', 'musica', 'bio', 'contacto'][i]}`} className="hover:text-white transition-colors">{item}</a>
              </motion.li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="text-[10px] font-black border border-white/20 px-3 py-1 rounded-md hover:bg-white hover:text-black transition-all uppercase"
            >
              {lang === 'es' ? 'ENG' : 'ESP'}
            </button>
            <motion.a 
              href={links.spotify} 
              target="_blank" 
              className="bg-green-500 text-black text-[10px] px-4 py-2 rounded-full font-black uppercase flex items-center gap-2" 
              variants={magneticButton} 
              whileHover="hover" 
              whileTap="tap"
            >
              <SpotifyIcon size={14} />
              {t.listen}
            </motion.a>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <motion.section ref={heroRef} id="inicio" className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden" initial="initial" animate="animate" variants={staggerChildren}>
        <motion.div className="absolute inset-0 opacity-60" style={{ y: backgroundY }}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black"></div>
          <div className="w-full h-full bg-cover bg-center scale-110" style={{ backgroundImage: "url('foto leon.jpeg')" }} />
        </motion.div>
        <div className="relative z-10 space-y-6">
          <motion.h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic" variants={scaleInUp}>León Goitia</motion.h1>
          <motion.p className="text-lg md:text-2xl font-light tracking-[0.4em] text-zinc-300 uppercase" variants={scaleInUp}>{t.sub}</motion.p>
          <motion.div className="pt-8 flex flex-col md:flex-row gap-4 justify-center" variants={scaleInUp}>
            {/* BOTÓN SPOTIFY */}
            <motion.a href={links.spotify} target="_blank" className="bg-[#1DB954] text-black px-10 py-4 rounded-full text-lg font-black uppercase flex items-center justify-center gap-3" variants={magneticButton} whileHover="hover">
              <SpotifyIcon size={24} />
              Spotify
            </motion.a>
            {/* BOTÓN INSTAGRAM */}
            <motion.a href={links.instagram} target="_blank" className="bg-white/10 backdrop-blur-md px-10 py-4 rounded-full text-lg font-black border border-white/20 uppercase text-white flex items-center justify-center gap-3" variants={magneticButton} whileHover="hover">
              <Instagram size={24} />
              Instagram
            </motion.a>
            {/* BOTÓN TIKTOK */}
            <motion.a href={links.tiktok} target="_blank" className="bg-black/40 backdrop-blur-md px-10 py-4 rounded-full text-lg font-black border border-white/20 uppercase text-white flex items-center justify-center gap-3" variants={magneticButton} whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.6)", borderColor: "#ff0050" }}>
              <Music2 size={24} />
              TikTok
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* --- NOVEDADES DESTACADAS --- */}
      <motion.section id="novedades" className="py-32 max-w-6xl mx-auto px-6" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerChildren}>
        <motion.h2 className="text-5xl font-black mb-16 tracking-tighter uppercase border-l-4 border-green-500 pl-6" variants={scaleInUp}>{t.news}</motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div variants={scaleInUp} className="md:col-span-2 bg-gradient-to-br from-green-500/20 to-zinc-900/50 p-10 md:p-16 rounded-[48px] border border-green-500/30 group relative overflow-hidden">
            <div className="flex justify-between items-start mb-8">
              <span className="text-xs font-black text-green-500 tracking-[0.3em] uppercase italic">{t.lucyTag}</span>
              <span className="text-[10px] font-black bg-green-500 text-black px-4 py-1 rounded-full uppercase">{t.lucyStatus}</span>
            </div>
            <div className="max-w-2xl">
              <h3 className="text-5xl md:text-7xl font-black uppercase italic leading-tight group-hover:text-green-500 transition-colors mb-6">{t.lucyTitle}</h3>
              <p className="text-zinc-200 text-lg md:text-xl font-light leading-relaxed mb-8">{t.lucyDesc}</p>
              <motion.a href={links.spotify} target="_blank" className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-full font-black uppercase text-sm tracking-widest hover:bg-green-500 transition-colors" whileHover={{ scale: 1.05 }}>
                <SpotifyIcon size={18} />
                {lang === 'es' ? 'Escuchar Ahora' : 'Listen Now'}
              </motion.a>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-green-500/10 blur-[100px] rounded-full group-hover:bg-green-500/20 transition-all duration-700" />
          </motion.div>

          <motion.div variants={scaleInUp} className="bg-zinc-900/50 p-10 rounded-[40px] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="mb-6">
              <span className="text-[10px] font-black text-zinc-500 tracking-widest uppercase italic">Coming Soon</span>
            </div>
            <h3 className="text-3xl font-black uppercase italic mb-4 leading-tight">{t.albumTitle}</h3>
            <p className="text-zinc-400 text-base font-light leading-relaxed">{t.albumDesc}</p>
          </motion.div>

          {newsItemsFromAdmin.length > 0 ? (
            newsItemsFromAdmin.map((item) => (
              <motion.div key={item.id} variants={scaleInUp} className="bg-zinc-900/30 p-10 rounded-[40px] border border-white/5 hover:border-green-500/30 transition-colors group">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">{item.createdAt}</span>
                </div>
                <h3 className="text-2xl font-black uppercase italic mb-4">{item.title}</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">{item.description}</p>
              </motion.div>
            ))
          ) : null}
        </div>
      </motion.section>

      {/* --- MÚSICA --- */}
      <motion.section id="musica" className="py-32 max-w-6xl mx-auto px-6" initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.1 }} variants={staggerChildren}>
        <motion.h2 className="text-4xl font-bold mb-16 tracking-tighter uppercase border-l-4 border-green-500 pl-6 text-white" variants={scaleInUp}>{t.music}</motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div className="space-y-6" variants={scaleInUp}>
            <div className="flex flex-col"><h3 className="text-sm font-black uppercase tracking-[0.3em] text-zinc-500">{lang === 'es' ? 'Último Lanzamiento' : 'Latest Release'}</h3><p className="text-2xl font-black italic uppercase text-white tracking-tight">La Lucy</p></div>
            <motion.div className="bg-zinc-900 rounded-[28px] p-2 border border-white/5 shadow-2xl relative group overflow-hidden" variants={cardHover} initial="rest" whileHover="hover">
              <iframe style={{ borderRadius: '20px' }} src="https://open.spotify.com/embed/album/6DDKEvCcs0qQBEgSCcxg3K?utm_source=generator" width="100%" height="352" frameBorder="0" allowFullScreen={true} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" className="relative z-10"></iframe>
            </motion.div>
          </motion.div>
          <motion.div className="lg:col-span-2 space-y-6" variants={scaleInUp}>
            <div className="flex items-center justify-between"><div><h3 className="text-sm font-black uppercase tracking-[0.3em] text-green-500 font-bold">{lang === 'es' ? 'Álbum' : 'Album'}</h3><p className="text-2xl font-black italic uppercase text-white tracking-tight">El Principio De Un Final</p></div></div>
            <motion.div className="bg-zinc-900 rounded-[28px] p-2 border border-white/5 shadow-2xl relative group overflow-hidden" variants={cardHover} initial="rest" whileHover="hover">
              <iframe style={{ borderRadius: '20px' }} src="https://open.spotify.com/embed/album/48XEOvJBkx1Dw2rGZWeWg9?utm_source=generator" width="100%" height="352" frameBorder="0" allowFullScreen={true} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" className="relative z-10"></iframe>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* --- BIO --- */}
      <motion.section id="bio" className="py-32 bg-zinc-950 px-6" initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerChildren}>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="overflow-hidden"><motion.h2 variants={textReveal} className="text-5xl font-black uppercase italic tracking-tight text-white pb-2">{t.bio}</motion.h2></div>
          <div className="text-xl text-zinc-400 leading-relaxed font-light">
            <motion.p variants={scaleInUp} className="mb-6">
              <span className="text-white font-bold text-2xl">León Goitia</span> {t.bioP1.slice(11)}
            </motion.p>
            <AnimatePresence>
              {isBioExpanded && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.6 }} className="space-y-6 overflow-hidden pt-6">
                  <p>{t.bioP2}</p>
                  <p className="text-green-500 font-bold uppercase tracking-widest font-bold">{t.bioP3}</p>
                </motion.div>
              )}
            </AnimatePresence>
            <motion.button variants={scaleInUp} onClick={() => setIsBioExpanded(!isBioExpanded)} className="mt-8 text-green-500 font-black uppercase text-xs tracking-widest border-b border-green-500/30 pb-2">
              {isBioExpanded ? t.bioBtn[1] : t.bioBtn[0]}
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* --- TOUR & CONTACTO --- */}
      <motion.section id="contacto" className="py-32 max-w-6xl mx-auto px-6" initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.2 }} variants={staggerChildren}>
        <div className="grid md:grid-cols-2 gap-20">
          <motion.div variants={scaleInUp} className="space-y-8">
            <h3 className="text-sm font-black uppercase tracking-[0.4em] text-green-500 font-bold">Live Experience</h3>
            <h2 className="text-4xl font-black uppercase italic text-white tracking-tighter">Tour 2026</h2>
            <div className="space-y-4">
              {tourItems.length > 0 ? tourItems.map((show) => (
                <motion.div key={show.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="flex justify-between items-center border-b border-zinc-900 py-6 group">
                  <div>
                    <p className="text-green-500 font-black uppercase text-[10px] tracking-widest">{show.tourDate}</p>
                    <h4 className="text-2xl font-black uppercase italic group-hover:text-green-500 transition-colors">{show.tourLocation}</h4>
                  </div>
                  <motion.button onClick={scrollToNewsletter} className="bg-white text-black px-6 py-2 rounded-full text-[10px] font-black uppercase hover:bg-green-500 transition-colors">Tickets</motion.button>
                </motion.div>
              )) : (
                <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 text-center">
                  <p className="text-zinc-400 font-light mb-4 italic">{lang === 'es' ? 'Nuevas fechas próximamente...' : 'New dates coming soon...'}</p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div variants={scaleInUp} className="space-y-8">
            <h3 className="text-3xl font-bold uppercase italic text-white font-bold">{t.contact}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="name" placeholder={t.form[0]} required className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl focus:border-green-500 text-white outline-none font-bold" />
              <input type="email" name="email" placeholder="Email" required className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl focus:border-green-500 text-white outline-none font-bold" />
              <textarea name="message" rows={4} placeholder={t.form[1]} required className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl focus:border-green-500 text-white outline-none font-bold"></textarea>
              <motion.button type="submit" className="w-full bg-white text-black font-black py-4 rounded-xl uppercase text-xs tracking-widest flex items-center justify-center gap-2" whileHover={{ scale: 1.03, backgroundColor: "rgb(29, 185, 84)" }}>
                <Send size={16} />
                {status || t.form[2]}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.section>

      {/* --- NEWSLETTER --- */}
      <motion.section ref={newsletterRef} id="newsletter" className="py-24 px-6" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
        <motion.div className="max-w-4xl mx-auto bg-green-500 p-12 rounded-[40px] text-black flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden" whileHover={{ boxShadow: "0px 20px 50px rgba(29, 185, 84, 0.5)" }}>
          <div className="flex-1 space-y-4 relative z-10"><h2 className="text-4xl font-black uppercase italic leading-tight tracking-tighter">{t.newsSub}</h2><p className="font-medium opacity-80">{t.newsDesc}</p></div>
          <form onSubmit={handleNewsletter} className="flex-1 w-full flex flex-col sm:flex-row gap-2 relative z-10">
            <input name="email" type="email" placeholder={t.newsInp} required className="flex-1 bg-black/10 border border-black/10 p-4 rounded-2xl focus:bg-white placeholder:text-black/50 text-black font-bold outline-none" />
            <motion.button className="bg-black text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:scale-105 transition-all">
              <Mail size={16} />
              {newsletterStatus || t.newsBtn}
            </motion.button>
          </form>
        </motion.div>
      </motion.section>

      <footer className="py-12 border-t border-zinc-900 text-center space-y-8 bg-black">
        <div className="flex justify-center gap-8">
          <motion.a href={links.instagram} target="_blank" className="text-zinc-500 hover:text-white flex items-center gap-2 uppercase text-[10px] font-black tracking-widest transition-colors" whileHover={{ y: -2 }}>
            <Instagram size={14} /> Instagram
          </motion.a>
          <motion.a href={links.tiktok} target="_blank" className="text-zinc-500 hover:text-[#ff0050] flex items-center gap-2 uppercase text-[10px] font-black tracking-widest transition-colors" whileHover={{ y: -2 }}>
            <Music2 size={14} /> TikTok
          </motion.a>
          <motion.a href={links.spotify} target="_blank" className="text-zinc-500 hover:text-[#1DB954] flex items-center gap-2 uppercase text-[10px] font-black tracking-widest transition-colors" whileHover={{ y: -2 }}>
            <SpotifyIcon size={14} /> Spotify
          </motion.a>
        </div>
        <p className="text-zinc-700 text-[10px] uppercase tracking-[0.3em] font-bold">© 2026 LEÓN GOITIA HUERTAS.</p>
      </footer>
    </div>
  );
}