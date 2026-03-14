'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as any } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as any } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Premium Glassmorphism Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10"
      >
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-3 items-center h-28">
            {/* Left: Logo */}
            <motion.a
              href="#hero"
              className="flex items-center justify-start"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/sb-logo.jpg"
                alt="SB Football Academy Logo"
                width={200}
                height={67}
                className="h-16 w-auto rounded-sm shadow-lg shadow-[#d4af37]/20"
                priority
              />
            </motion.a>

            {/* Center: Navigation Links (Perfectly Centered) */}
            <div className="hidden md:flex justify-center items-center gap-32">
              {[
                { href: '#hero', label: 'DOMŮ', external: false },
                { href: '#about', label: 'O NÁS', external: false },
                { href: '#cenik', label: 'CENÍK', external: false },
              ].map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-white/90 hover:text-[#d4af37] transition-all duration-300 font-bold tracking-[0.2em] text-sm relative group whitespace-nowrap"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#d4af37] to-[#b8860b] group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ))}

              {/* Instagram Icon */}
              <motion.a
                href="https://www.instagram.com/sb_football_academy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#d4af37] hover:opacity-100 transition-all duration-300"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>
            </div>

            {/* Right: Mobile Menu Button */}
            <div className="flex justify-end">
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden relative z-50 w-10 h-10 flex flex-col justify-center items-center gap-1.5"
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-7 h-0.5 bg-white/90 rounded-full transition-all"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-7 h-0.5 bg-white/90 rounded-full transition-all"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-7 h-0.5 bg-white/90 rounded-full transition-all"
                />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={isMobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-40 md:hidden bg-black/95 backdrop-blur-lg"
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-8">
          {[
            { href: '#hero', label: 'DOMŮ', external: false },
            { href: '#about', label: 'O NÁS', external: false },
            { href: '#cenik', label: 'CENÍK', external: false },
          ].map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
              className="text-white/90 hover:text-[#d4af37] transition-all duration-300 font-bold tracking-[0.1em] text-3xl relative group py-4"
              whileTap={{ scale: 0.95 }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-[#d4af37] to-[#b8860b] group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}

          {/* Instagram Icon in Mobile Menu */}
          <motion.a
            href="https://www.instagram.com/sb_football_academy"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            initial={{ opacity: 0, y: 20 }}
            animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="text-white/70 hover:text-[#d4af37] hover:opacity-100 transition-all duration-300 mt-4"
            whileTap={{ scale: 0.95 }}
            aria-label="Instagram"
          >
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </motion.a>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-4 pt-24 relative overflow-hidden"
      >
        {/* Enhanced background gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#d4af37]/15 to-transparent rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-blue-600/10 to-transparent rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#d4af37]/5 via-transparent to-blue-600/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1
              variants={fadeInUp}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-10 tracking-tighter leading-[0.95]"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              ELITNÍ FOTBALOVÝ
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f4e4a6] to-[#b8860b] animate-gradient">
                TRÉNINK
              </span>
              <br />
              PRO JEDNOTLIVCE
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl sm:text-2xl md:text-3xl text-white/80 mb-14 max-w-4xl mx-auto leading-relaxed font-light text-center"
            >
              Individuální rozvoj dovedností, sebevědomí
              <br className="hidden sm:block" />
              a herní inteligence pro děti a dorost
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.a
                href="#cenik"
                className="px-12 py-6 bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black font-bold text-lg rounded-sm hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                ZOBRAZIT CENÍK
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center px-4 py-32 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              variants={fadeInUp}
            >
              <h2 className="text-6xl sm:text-7xl md:text-8xl font-black mb-10 leading-tight" style={{ fontFamily: 'var(--font-montserrat)' }}>
                O <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#b8860b]">SB ACADEMY</span>
              </h2>
              <div className="w-28 h-2 bg-gradient-to-r from-[#d4af37] to-[#b8860b] mb-12 rounded-full"></div>
              <p className="text-white/75 text-xl mb-8 leading-relaxed font-light">
                SB Football Academy se zaměřuje na špičkový individuální trénink
                fotbalu pro děti a mládež. Naši profesionální trenéři s UEFA licencí
                se věnují rozvoji technických dovedností, taktického myšlení a mentální
                síly každého hráče.
              </p>
              <p className="text-white/75 text-xl mb-10 leading-relaxed font-light">
                Věříme, že osobní přístup odemyká skutečný potenciál. Ať už
                vaše dítě s fotbalem teprve začíná, nebo se chce posunout na
                vyšší úroveň, naše tréninková programy jsou navrženy tak, aby
                budovaly sebevědomí, disciplínu a celoživotní vášeň pro fotbal.
              </p>
              <motion.div
                className="flex flex-wrap gap-8 mt-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <motion.div
                  variants={fadeInUp}
                  className="flex items-center gap-3"
                >
                  <div className="w-4 h-4 bg-gradient-to-r from-[#d4af37] to-[#b8860b] rounded-full shadow-lg shadow-[#d4af37]/50"></div>
                  <span className="text-white/90 font-semibold text-lg">Licence UEFA</span>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex items-center gap-3"
                >
                  <div className="w-4 h-4 bg-gradient-to-r from-[#d4af37] to-[#b8860b] rounded-full shadow-lg shadow-[#d4af37]/50"></div>
                  <span className="text-white/90 font-semibold text-lg">10+ let zkušeností</span>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="flex items-center gap-3"
                >
                  <div className="w-4 h-4 bg-gradient-to-r from-[#d4af37] to-[#b8860b] rounded-full shadow-lg shadow-[#d4af37]/50"></div>
                  <span className="text-white/90 font-semibold text-lg">Individuální přístup</span>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: '500+', label: 'Tréninků ročně', delay: 0 },
                { number: '100+', label: 'Spokojených hráčů', delay: 0.1 },
                { number: '1:1', label: 'Osobní přístup', delay: 0.2 },
                { number: '100%', label: 'Profesionalita', delay: 0.3 },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-sm blur-xl"></div>
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 p-10 rounded-sm hover:border-[#d4af37]/70 transition-all duration-500 hover:shadow-2xl hover:shadow-[#d4af37]/20">
                    <h3 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d4af37] to-[#b8860b] mb-4 group-hover:scale-110 transition-transform duration-500" style={{ fontFamily: 'var(--font-montserrat)' }}>
                      {stat.number}
                    </h3>
                    <p className="text-white/70 text-base font-semibold tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ceník Section - Premium Pricing */}
      <section
        id="cenik"
        className="px-4 py-32 pb-32 bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#d4af37]/8 to-transparent rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-16 md:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            variants={fadeIn}
            className="text-center space-y-8"
          >
            <h2 className="text-6xl sm:text-7xl md:text-8xl font-black mb-6" style={{ fontFamily: 'var(--font-montserrat)' }}>
              CENÍK <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#b8860b]">SLUŽEB</span>
            </h2>
            <div className="w-28 h-2 bg-gradient-to-r from-[#d4af37] to-[#b8860b] mx-auto rounded-full"></div>
            <p className="text-white/75 text-2xl max-w-4xl mx-auto font-light leading-relaxed pt-6">
              Transparentní ceny za profesionální fotbalový trénink nejvyšší kvality
            </p>
          </motion.div>

          {/* Premium Pricing Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16"
          >
            {[
              {
                title: '1:1 Individuální trénink',
                price: '600 Kč',
                period: 'hodina',
                icon: '🎯',
                gradient: 'from-blue-600/30 to-transparent',
                features: [
                  'Maximální pozornost trenéra',
                  'Personalizovaný plán',
                  'Okamžitá zpětná vazba',
                  'Rychlý pokrok',
                  'Flexibilní časy',
                ],
                popular: false,
              },
              {
                title: '2:1 Duo trénink',
                price: '500 Kč',
                period: 'dítě / hodina',
                icon: '👥',
                gradient: 'from-[#d4af37]/30 to-transparent',
                features: [
                  'Trénink s kamarádem',
                  'Individuální pozornost',
                  'Konkurenční motivace',
                  'Párová cvičení',
                  'Skvělá cena',
                ],
                popular: true,
              },
              {
                title: 'Skupinový trénink',
                price: '450 Kč',
                period: 'dítě / hodina',
                subtitle: '4-6 hráčů',
                icon: '⚽',
                gradient: 'from-green-600/30 to-transparent',
                features: [
                  'Malá skupina',
                  'Týmová dynamika',
                  'Sociální rozvoj',
                  'Reálné herní situace',
                  'Nejlepší poměr cena/výkon',
                ],
                popular: false,
              },
              {
                title: 'Specializovaný postový trénink',
                price: '700 Kč',
                period: 'dítě / hodina',
                icon: '🏆',
                gradient: 'from-purple-600/30 to-transparent',
                features: [
                  'Pozice-specifický',
                  'Pokročilé techniky',
                  'Profesionální rozvoj',
                  'Taktická analýza',
                  'Elitní příprava',
                ],
                popular: false,
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="relative group"
              >
                {category.popular && (
                  <div className="mb-3 flex justify-center">
                    <div className="bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black text-xs font-bold px-6 py-2 rounded-full shadow-lg shadow-[#d4af37]/50 whitespace-nowrap">
                      NEJOBLÍBENĚJŠÍ
                    </div>
                  </div>
                )}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-sm blur-2xl`}
                ></div>
                <div
                  className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border-2 ${
                    category.popular
                      ? 'border-[#d4af37] shadow-2xl shadow-[#d4af37]/30'
                      : 'border-white/20'
                  } p-8 rounded-sm hover:border-[#d4af37]/70 transition-all duration-500 h-full flex flex-col`}
                >
                  <motion.div
                    className="text-6xl mb-6 text-center"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.4, type: "spring" }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2 text-center min-h-[3.5rem] flex items-center justify-center" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    {category.title}
                  </h3>
                  {category.subtitle && (
                    <p className="text-white/60 text-sm mb-4 text-center font-light">{category.subtitle}</p>
                  )}
                  <div className="mb-6 text-center">
                    <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d4af37] to-[#b8860b]" style={{ fontFamily: 'var(--font-montserrat)' }}>
                      {category.price}
                    </span>
                    <p className="text-white/60 text-sm mt-2 font-light">{category.period}</p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {category.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-white/80"
                      >
                        <span className="text-[#d4af37] text-lg font-bold mt-0.5 flex-shrink-0">✓</span>
                        <span className="font-medium text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.a
                    href="https://sb-academy.reservio.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center py-3 px-6 rounded-sm font-bold transition-all duration-300 text-sm ${
                      category.popular
                        ? 'bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-black shadow-lg shadow-[#d4af37]/30 hover:shadow-2xl hover:shadow-[#d4af37]/50'
                        : 'border-2 border-white/30 text-white hover:bg-white/10 hover:border-[#d4af37]'
                    }`}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    REZERVOVAT
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            variants={fadeIn}
            className="pt-12 mt-12"
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-sm p-8 hover:border-[#d4af37]/50 transition-all duration-500">
              <h4 className="text-2xl font-bold mb-6 text-[#d4af37] text-center" style={{ fontFamily: 'var(--font-montserrat)' }}>
                Důležité informace
              </h4>
              <div className="grid md:grid-cols-3 gap-8 text-white/75 text-base">
                <div>
                  <p className="font-semibold mb-2 text-white/90">✓ Profesionální UEFA trenéři</p>
                  <p className="text-sm font-light">Všichni naši trenéři mají certifikaci UEFA</p>
                </div>
                <div>
                  <p className="font-semibold mb-2 text-white/90">✓ Moderní tréninkové vybavení</p>
                  <p className="text-sm font-light">Veškeré vybavení je zahrnuto v ceně</p>
                </div>
                <div>
                  <p className="font-semibold mb-2 text-white/90">✓ Flexibilní rezervace</p>
                  <p className="text-sm font-light">Jednoduché plánování podle vašich potřeb</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Premium Footer */}
      <footer className="border-t border-white/10 py-16 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          {/* Logo Section */}
          <motion.div
            className="flex flex-col items-center gap-4 mb-12"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src="/sb-logo.jpg"
              alt="SB Football Academy"
              width={160}
              height={53}
              className="h-14 w-auto rounded-sm shadow-lg shadow-[#d4af37]/20"
            />
            <p className="text-white/50 text-sm font-light text-center">
              Elitní fotbalový trénink pro jednotlivce
            </p>
          </motion.div>

          {/* Footer Bottom */}
          <div className="pt-8 border-t border-white/10 text-center">
            <p className="text-white/50 text-base font-light">
              &copy; 2024 SB Football Academy. Všechna práva vyhrazena.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
