"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Check, Copy, ChevronRight, Sparkles } from "lucide-react";

type Tab = "home" | "about" | "contact";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Auto transition list for touch swipe / key controls
  const tabList: Tab[] = ["home", "about", "contact"];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = tabList.indexOf(activeTab);
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        const nextIndex = (currentIndex + 1) % tabList.length;
        setActiveTab(tabList[nextIndex]);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        const prevIndex = (currentIndex - 1 + tabList.length) % tabList.length;
        setActiveTab(tabList[prevIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Nav Items
  const navItems = [
    { id: "home" as Tab, label: "BOSH SAHIFA" },
    { id: "about" as Tab, label: "MEN HAQIMDA" },
    { id: "contact" as Tab, label: "ALOQAGA CHIQISH" },
  ];

  // Social Links
  const socialLinks = [
    { name: "Figma", icon: "/assets/figma.png", url: "https://figma.com", color: "hover:shadow-[#F24E1E]/30" },
    { name: "Tabler", icon: "/assets/tabler.png", url: "https://tabler.io", color: "hover:shadow-[#0052FF]/30" },
    { name: "YouTube", icon: "/assets/youtube (2).png", url: "https://youtube.com", color: "hover:shadow-[#FF0000]/30" },
    { name: "Instagram", icon: "/assets/instagram (3).png", url: "https://instagram.com", color: "hover:shadow-[#E1306C]/30" },
    { name: "Telegram", icon: "/assets/telegram (3).png", url: "https://t.me/shodiyaxon9", color: "hover:shadow-[#0088cc]/30" },
    { name: "TikTok", icon: "/assets/tiktok.png", url: "https://tiktok.com", color: "hover:shadow-[#00F2FE]/30" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden select-none">
      
      {/* Header/Navbar */}
      <header className="w-full z-50 py-6 px-6 md:px-12 flex justify-between items-center bg-transparent max-w-7xl mx-auto">
        {/* Decorative subtle logo or badge */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => setActiveTab("home")}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            <span className="font-bold text-white text-sm">AJ</span>
          </div>
          <span className="font-display font-semibold tracking-wider text-white/90 text-sm group-hover:text-orange-400 transition-colors">
            AKBAROV
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative py-2 px-1 text-sm font-display tracking-widest font-semibold text-white/70 hover:text-white transition-all cursor-pointer"
            >
              {item.label}
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white hover:text-orange-400 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[76px] bg-black/95 backdrop-blur-xl border-b border-white/10 z-40 py-8 px-6 flex flex-col gap-6 md:hidden shadow-2xl"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`py-3 text-left font-display tracking-widest font-semibold text-lg transition-colors flex justify-between items-center ${
                  activeTab === item.id ? "text-orange-400" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div layoutId="mobileIndicator" className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-center py-6">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: BOSH SAHIFA */}
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              {/* Left Column: Avatar & Details */}
              <div className="col-span-1 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
                
                {/* Profile Avatar Frame with LayoutId to transition to other pages */}
                <motion.div
                  layoutId="avatar-frame"
                  className="relative w-44 h-44 md:w-52 md:h-52 rounded-3xl p-1.5 bg-gradient-to-br from-orange-400 via-amber-500 to-transparent shadow-xl shadow-black/40 group overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900">
                    <Image
                      src="/assets/rasmim.png"
                      alt="Akbarov Javohir Avatar"
                      fill
                      sizes="(max-width: 768px) 176px, 208px"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      priority
                    />
                  </div>
                </motion.div>

                {/* Name */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-1"
                >
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display tracking-wide drop-shadow">
                    Akbarov Javohir
                  </h1>
                  <p className="text-orange-400 font-semibold tracking-wider text-xs md:text-sm uppercase flex items-center justify-center lg:justify-start gap-1.5">
                    <Sparkles size={14} className="animate-pulse" />
                    Frontend Developer / UI-UX Designer
                  </p>
                </motion.div>

                {/* Social Icons Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-3 gap-4 w-full max-w-[280px] lg:max-w-xs mt-2"
                >
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative aspect-square rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 p-3.5 flex items-center justify-center group shadow-md transition-all hover:bg-white/10 ${social.color} hover:shadow-xl hover:-translate-y-1`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={social.icon}
                          alt={social.name}
                          fill
                          sizes="60px"
                          className="object-contain filter group-hover:brightness-110 transition-all"
                        />
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              </div>

              {/* Right Column: 3D Characters Illustrations */}
              <div className="col-span-1 lg:col-span-7 flex justify-center items-end relative min-h-[340px] md:min-h-[440px] w-full">
                
                {/* Yellow Character Float Animation */}
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 w-[42%] aspect-[4/5] -mr-8 md:-mr-12"
                >
                  <Image
                    src="/assets/rasmcha1.png"
                    alt="3D yellow character working on laptop"
                    fill
                    sizes="(max-width: 768px) 150px, 300px"
                    className="object-contain filter drop-shadow-[0_20px_50px_rgba(194,97,5,0.25)]"
                    priority
                  />
                </motion.div>

                {/* Blue Character Float Animation (Offset duration and delay) */}
                <motion.div
                  animate={{ y: [0, -16, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="relative z-20 w-[52%] aspect-[4/5]"
                >
                  <Image
                    src="/assets/rasmcha2.png"
                    alt="3D blue character sitting in armchair"
                    fill
                    sizes="(max-width: 768px) 180px, 350px"
                    className="object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: MEN HAQIMDA */}
          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full flex flex-col justify-between min-h-[75vh]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center flex-1">
                {/* Left Column: Avatar shared layout */}
                <div className="col-span-1 lg:col-span-4 flex justify-center">
                  <motion.div
                    layoutId="avatar-frame"
                    className="relative w-48 h-48 md:w-64 md:h-64 rounded-3xl p-1.5 bg-gradient-to-br from-orange-400 via-amber-500 to-transparent shadow-xl shadow-black/40 overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900">
                      <Image
                        src="/assets/rasmim.png"
                        alt="Akbarov Javohir Avatar"
                        fill
                        sizes="(max-width: 768px) 192px, 256px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Right Column: About Info Card */}
                <div className="col-span-1 lg:col-span-8 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl"
                  >
                    <h2 className="text-2xl md:text-3xl font-bold font-display text-white flex items-center gap-2">
                      <span className="w-2.5 h-6 rounded bg-orange-500" />
                      Mening Ma'lumotlarim
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1 border-l-2 border-orange-500/30 pl-4 hover:border-orange-500 transition-colors">
                        <span className="text-orange-400 font-semibold tracking-wider text-xs uppercase">Tanishuv</span>
                        <p className="text-white/90 text-sm md:text-base leading-relaxed">
                          Mening ismim Javohir. 11 yoshdaman.
                        </p>
                      </div>

                      <div className="space-y-1 border-l-2 border-orange-500/30 pl-4 hover:border-orange-500 transition-colors">
                        <span className="text-orange-400 font-semibold tracking-wider text-xs uppercase">Manzil</span>
                        <p className="text-white/90 text-sm md:text-base leading-relaxed">
                          O'zbekiston Respublikasi, Farg'ona viloyati, O'zbekiston tumani.
                        </p>
                      </div>

                      <div className="space-y-1 border-l-2 border-orange-500/30 pl-4 hover:border-orange-500 transition-colors">
                        <span className="text-orange-400 font-semibold tracking-wider text-xs uppercase">Hobbiyim</span>
                        <p className="text-white/90 text-sm md:text-base leading-relaxed">
                          Sayt yaratish va mobil o'yinlar o'ynash.
                        </p>
                      </div>

                      <div className="space-y-1 border-l-2 border-orange-500/30 pl-4 hover:border-orange-500 transition-colors">
                        <span className="text-orange-400 font-semibold tracking-wider text-xs uppercase">Maqsadlar</span>
                        <p className="text-white/90 text-sm md:text-base leading-relaxed">
                          Prezident maktabiga o'qishga kirish va kelajakda davlat prezidenti yoki malakali dasturchi bo'lish.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Big Footer Name */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 0.15, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full text-center py-6 mt-10"
              >
                <span className="font-display font-light text-white text-3xl sm:text-5xl md:text-7xl lg:text-[6.5vw] tracking-[0.5em] md:tracking-[0.8em] uppercase select-none block leading-none">
                  AKBAROV JAVOHIR
                </span>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 3: ALOQAGA CHIQISH */}
          {activeTab === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full flex flex-col justify-between min-h-[75vh]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center flex-1">
                {/* Left Column: Contact details card */}
                <div className="col-span-1 lg:col-span-8 space-y-6 order-2 lg:order-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl"
                  >
                    <h2 className="text-2xl md:text-3xl font-bold font-display text-white flex items-center gap-2">
                      <span className="w-2.5 h-6 rounded bg-orange-500" />
                      Bog'lanish Ma'lumotlari
                    </h2>

                    <div className="flex flex-col gap-6">
                      
                      {/* Phone item */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                        <div className="flex items-center gap-4">
                          <div className="p-3.5 rounded-xl bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform">
                            <Phone size={22} />
                          </div>
                          <div>
                            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider block">Mobile Raqam</span>
                            <a href="tel:+998905868385" className="text-white font-semibold text-lg hover:text-orange-400 transition-colors">
                              90 586 83 85
                            </a>
                          </div>
                        </div>
                        <button
                          onClick={() => handleCopy("+998905868385", "phone")}
                          className="self-end sm:self-auto flex items-center gap-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-sm transition-all"
                        >
                          {copiedText === "phone" ? (
                            <>
                              <Check size={16} className="text-green-400" />
                              <span>Nusxalandi</span>
                            </>
                          ) : (
                            <>
                              <Copy size={16} />
                              <span>Nusxalash</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Email item */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                        <div className="flex items-center gap-4">
                          <div className="p-3.5 rounded-xl bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform">
                            <Mail size={22} />
                          </div>
                          <div>
                            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider block">Email</span>
                            <a href="mailto:shodiyaxon9@gmail.com" className="text-white font-semibold text-lg hover:text-orange-400 transition-colors break-all">
                              shodiyaxon9@gmail.com
                            </a>
                          </div>
                        </div>
                        <button
                          onClick={() => handleCopy("shodiyaxon9@gmail.com", "email")}
                          className="self-end sm:self-auto flex items-center gap-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-sm transition-all"
                        >
                          {copiedText === "email" ? (
                            <>
                              <Check size={16} className="text-green-400" />
                              <span>Nusxalandi</span>
                            </>
                          ) : (
                            <>
                              <Copy size={16} />
                              <span>Nusxalash</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Thank you note */}
                      <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-500/10 to-amber-600/10 border border-orange-500/20 text-center sm:text-left">
                        <p className="text-orange-300 font-medium text-sm md:text-base leading-relaxed">
                          Menga ajratilgan vaqt uchun katta rahmat!
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Column: Avatar shared layout */}
                <div className="col-span-1 lg:col-span-4 flex justify-center order-1 lg:order-2">
                  <motion.div
                    layoutId="avatar-frame"
                    className="relative w-48 h-48 md:w-64 md:h-64 rounded-3xl p-1.5 bg-gradient-to-br from-orange-400 via-amber-500 to-transparent shadow-xl shadow-black/40 overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900">
                      <Image
                        src="/assets/rasmim.png"
                        alt="Akbarov Javohir Avatar"
                        fill
                        sizes="(max-width: 768px) 192px, 256px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Big Footer Name */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 0.15, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full text-center py-6 mt-10"
              >
                <span className="font-display font-light text-white text-3xl sm:text-5xl md:text-7xl lg:text-[6.5vw] tracking-[0.5em] md:tracking-[0.8em] uppercase select-none block leading-none">
                  AKBAROV JAVOHIR
                </span>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer copyright */}
      <footer className="w-full py-4 text-center text-xs text-white/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Akbarov Javohir. Barcha huquqlar himoyalangan.</span>
          <span className="flex items-center gap-1">
            Created with passion by Antigravity AI
          </span>
        </div>
      </footer>
    </div>
  );
}
