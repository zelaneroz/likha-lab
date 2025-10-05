"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "/public/images/logo.svg";

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <section
      className="relative h-screen w-full bg-cover bg-center flex items-center justify-start brightness-105 contrast-125"
      style={{
        backgroundImage: "url('/images/likhalabs-bg.webp')",
      }}
    >
      {/* === Enhanced Gradient Overlay === */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* === NAVIGATION OVERLAY === */}
      <nav className="absolute top-12 right-20 z-30 flex items-center gap-20 text-gray-100 font-light text-2xl">
        <Link href="/" className="hover:text-indigo-400 transition">
          Home
        </Link>

        <Link href="#about" className="hover:text-indigo-400 transition">
          About
        </Link>

        {/* Dropdown for Initiatives */}
        <div
  className="relative group"
  onMouseEnter={() => {
    clearTimeout((window as any).dropdownTimeout);
    setShowDropdown(true);
  }}
  onMouseLeave={() => {
    // Add a slight delay before closing the dropdown
    (window as any).dropdownTimeout = setTimeout(() => {
      setShowDropdown(false);
    }, 200);
  }}
>
  <button className="hover:text-indigo-400 transition">
    Initiatives
  </button>

  {showDropdown && (
    <div
      className="absolute right-0 mt-3 w-56 bg-black/80 backdrop-blur-md rounded-lg border border-gray-700 shadow-lg text-left pt-2 pb-2"
      onMouseEnter={() => {
        clearTimeout((window as any).dropdownTimeout);
        setShowDropdown(true);
      }}
      onMouseLeave={() => {
        (window as any).dropdownTimeout = setTimeout(() => {
          setShowDropdown(false);
        }, 200);
      }}
    >
      <Link
        href="/initiatives/likha-studio"
        className="block px-4 py-2 hover:bg-gray-800 transition"
      >
        Likha Studio
      </Link>
      <Link
        href="/initiatives/gawa-guro"
        className="block px-4 py-2 hover:bg-gray-800 transition"
      >
        Gawa + Guro
      </Link>
      <Link
        href="/initiatives/tuklas-kits"
        className="block px-4 py-2 hover:bg-gray-800 transition"
      >
        Tuklas Kits
      </Link>
    </div>
  )}
</div>


        <Link href="#footer" className="hover:text-indigo-400 transition">
          Contact Us
        </Link>
      </nav>

      {/* Glow Orb */}
      <motion.div
        className="absolute top-1/3 left-20 h-40 w-40 rounded-full bg-gradient-to-r from-orange-400 via-pink-300 to-green-200 blur-3xl z-10 opacity-80"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: [0.7, 1, 0.7],
          scale: [1, 1.1, 1],
        }}
        transition={{
          opacity: { duration: 1 },
          scale: { duration: 6, repeat: Infinity },
        }}
      />

      {/* Text + Logo Row */}
      <div className="relative z-20 px-10 md:px-24 max-w-6xl flex flex-col">
        <motion.div
          className="flex items-center gap-6 mb-10"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Title */}
          <motion.h1
            className="text-7xl md:text-9xl font-semibold drop-shadow-md cursor-pointer inline-block"
            style={{
              fontFamily: "var(--font-cardo), serif",
              backgroundImage: isHovered
                ? "linear-gradient(90deg, #8B5CF6, #6366F1, #8B5CF6)"
                : "none",
              WebkitBackgroundClip: isHovered ? "text" : "unset",
              WebkitTextFillColor: isHovered ? "transparent" : "white",
              backgroundSize: "200% auto",
              transition: "all 0.6s ease",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Likha Labs
          </motion.h1>

          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Image
              src={Logo}
              alt="Likha Labs Logo"
              width={130}
              height={130}
              className="opacity-95 hover:opacity-100 transition drop-shadow-lg"
            />
          </motion.div>
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="text-xl md:text-2xl text-gray-100 font-light drop-shadow-sm"
          style={{
            fontFamily: "var(--font-google-sans-code), sans-serif",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Empowering Rural Innovation. One Maker at a Time.
        </motion.p>
      </div>
    </section>
  );
}
