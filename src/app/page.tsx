"use client";

import type React from "react";

import Link from "next/link";
import Image from "next/image";
import { BookOpen, BarChart3, Sparkles } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [logoHovering, setLogoHovering] = useState(false);

  // Custom cursor tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Logo 3D transform values
  const logoRotateX = useMotionValue(0);
  const logoRotateY = useMotionValue(0);
  const logoScale = useMotionValue(1);

  const logoSpringConfig = { damping: 20, stiffness: 100 };
  const logoRotateXSpring = useSpring(logoRotateX, logoSpringConfig);
  const logoRotateYSpring = useSpring(logoRotateY, logoSpringConfig);
  const logoScaleSpring = useSpring(logoScale, logoSpringConfig);

  // Parallax effect for background elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX - innerWidth / 2) / 25);
    mouseY.set((clientY - innerHeight / 2) / 25);
  };

  const handleLogoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!logoHovering) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseXPos = e.clientX - centerX;
    const mouseYPos = e.clientY - centerY;

    // Calculate rotation based on cursor position (max 25 degrees)
    const rotateY = (mouseXPos / rect.width) * 25;
    const rotateX = -(mouseYPos / rect.height) * 25;

    logoRotateX.set(rotateX);
    logoRotateY.set(rotateY);
    logoScale.set(1.15);
  };

  const handleLogoMouseLeave = () => {
    setLogoHovering(false);
    logoRotateX.set(0);
    logoRotateY.set(0);
    logoScale.set(1);
  };

  useEffect(() => {
    setMounted(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#FAF8F4] to-[#E8C9A0] relative overflow-hidden cursor-none"
      onMouseMove={handleMouseMove}
    >
      {/* Custom Feather Cursor */}
      {mounted && (
        <>
          {/* Main feather cursor */}
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-50"
            style={{
              x: cursorXSpring,
              y: cursorYSpring,
            }}
          >
            <motion.div
              className="relative"
              animate={{
                rotate: isHovering ? [0, -10, 0] : 0,
              }}
              transition={{
                duration: 0.5,
                repeat: isHovering ? Infinity : 0,
              }}
            >
              {/* Feather emoji with glow effect */}
              <motion.div
                className="text-4xl"
                style={{
                  filter: "drop-shadow(0 2px 8px rgba(212, 165, 116, 0.6))",
                  transform: "rotate(-45deg)",
                }}
                animate={{
                  scale: isHovering ? [1, 1.2, 1] : 1,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                🪶
              </motion.div>

              {/* Sparkle trail effect */}
              {isHovering && (
                <motion.div
                  className="absolute -top-2 -right-2"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                >
                  <span className="text-xl">✨</span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>

          {/* Ink trail effect */}
          <motion.div
            className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-40"
            style={{
              x: cursorXSpring,
              y: cursorYSpring,
            }}
          >
            <motion.div
              className="w-full h-full rounded-full bg-gradient-to-r from-[#6B4423] to-[#D4A574]"
              animate={{
                scale: [1, 2, 0],
                opacity: [0.6, 0.3, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
              }}
            />
          </motion.div>
        </>
      )}

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#D4A574] rounded-full opacity-20"
            initial={{
              x:
                Math.random() *
                (typeof window !== "undefined" ? window.innerWidth : 1000),
              y:
                Math.random() *
                (typeof window !== "undefined" ? window.innerHeight : 1000),
            }}
            animate={{
              y: [
                null,
                Math.random() *
                  (typeof window !== "undefined" ? window.innerHeight : 1000),
              ],
              x: [
                null,
                Math.random() *
                  (typeof window !== "undefined" ? window.innerWidth : 1000),
              ],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Decorative background elements with parallax */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ x: mouseX, y: mouseY }}
      >
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-[#D4A574] rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-[#6B4423] rounded-full opacity-5 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="max-w-5xl w-full">
          {/* Logo and Title Section with Enhanced 3D effect */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="relative inline-block mb-6 perspective-1000"
              onMouseMove={handleLogoMouseMove}
              onMouseEnter={() => setLogoHovering(true)}
              onMouseLeave={handleLogoMouseLeave}
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                className="absolute inset-0 bg-[#D4A574] rounded-full blur-2xl opacity-30"
                animate={{
                  scale: logoHovering ? [1, 1.4, 1.2] : [1, 1.2, 1],
                  opacity: logoHovering ? [0.3, 0.6, 0.5] : [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: logoHovering ? 1.5 : 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                style={{
                  transformStyle: "preserve-3d",
                  rotateX: logoRotateXSpring,
                  rotateY: logoRotateYSpring,
                  scale: logoScaleSpring,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Enhanced glow layers */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(212, 165, 116, 0.4) 0%, transparent 70%)",
                    filter: "blur(30px)",
                    transform: "translateZ(-20px)",
                  }}
                  animate={
                    logoHovering
                      ? {
                          scale: [1, 1.3, 1.1],
                          opacity: [0.6, 0.9, 0.7],
                        }
                      : {}
                  }
                  transition={{ duration: 1, repeat: Infinity }}
                />

                <motion.div
                  style={{
                    transform: "translateZ(50px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <Image
                    src="/logo.png"
                    alt="مدارك"
                    width={200}
                    height={200}
                    className="relative mx-auto drop-shadow-2xl"
                    style={{
                      filter: logoHovering
                        ? "drop-shadow(0 20px 40px rgba(212, 165, 116, 0.6)) drop-shadow(0 10px 20px rgba(107, 68, 35, 0.3))"
                        : "drop-shadow(0 10px 25px rgba(212, 165, 116, 0.4))",
                    }}
                    priority
                  />
                </motion.div>

                {/* Floating sparkles around logo */}
                {logoHovering && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-2xl"
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: "translateZ(30px)",
                        }}
                        initial={{
                          x: 0,
                          y: 0,
                          opacity: 0,
                          scale: 0,
                        }}
                        animate={{
                          x: [0, Math.cos((i * Math.PI * 2) / 6) * 120],
                          y: [0, Math.sin((i * Math.PI * 2) / 6) * 120],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                          rotate: [0, 360],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.15,
                          ease: "easeOut",
                        }}
                      >
                        ✨
                      </motion.div>
                    ))}
                  </>
                )}
              </motion.div>
            </motion.div>

            <motion.div
              className="flex items-center justify-center gap-2 mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-[#D4A574]" />
              </motion.div>
              <p className="text-2xl md:text-3xl text-[#6B4423] font-semibold">
                نظام تتبع القراءة
              </p>
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-[#D4A574]" />
              </motion.div>
            </motion.div>

            <motion.p
              className="text-lg text-[#6B4423]/70 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              رحلتك نحو المعرفة تبدأ هنا • سجّل قراءاتك وتابع تقدمك
            </motion.p>
          </motion.div>

          {/* Action Cards with 3D tilt effect */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Submit Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.5 }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
              style={{ transformStyle: "preserve-3d" }}
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
            >
              <Link href="/submit" className="group block">
                <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-[#E8C9A0] hover:border-[#D4A574]">
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4A574]/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />

                  <div
                    className="relative p-10 text-center"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {/* Icon with 3D effect */}
                    <motion.div
                      className="relative inline-block mb-6"
                      whileHover={{ scale: 1.2, rotateZ: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="absolute inset-0 bg-[#D4A574] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      <div className="relative bg-gradient-to-br from-[#D4A574] to-[#6B4423] p-6 rounded-2xl">
                        <BookOpen
                          className="w-12 h-12 text-[#FAF8F4]"
                          strokeWidth={2.5}
                        />
                      </div>
                    </motion.div>

                    <h2 className="text-3xl font-bold text-[#6B4423] mb-3 group-hover:text-[#4A2F1A] transition-colors">
                      تسجيل قراءة
                    </h2>

                    <p className="text-[#6B4423]/70 text-lg leading-relaxed">
                      سجّل ساعات قراءتك اليومية وابدأ رحلتك نحو المعرفة
                    </p>

                    {/* Animated arrow */}
                    <motion.div
                      className="mt-6 flex items-center justify-center gap-2 text-[#D4A574] font-semibold"
                      whileHover={{ gap: 16 }}
                    >
                      <span>ابدأ الآن</span>
                      <motion.span
                        className="text-2xl"
                        animate={{ x: [0, -5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ←
                      </motion.span>
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              whileHover={{ scale: 1.05, rotateY: -5, rotateX: 5 }}
              style={{ transformStyle: "preserve-3d" }}
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
            >
              <Link href="/stats" className="group block">
                <div className="relative bg-gradient-to-br from-[#FAF8F4] to-[#F5F1E8] rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-[#E8C9A0] hover:border-[#D4A574]">
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4A574]/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />

                  <div
                    className="relative p-10 text-center"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {/* Icon with 3D effect */}
                    <motion.div
                      className="relative inline-block mb-6"
                      whileHover={{ scale: 1.2, rotateZ: -360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="absolute inset-0 bg-[#D4A574] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      <div className="relative bg-gradient-to-br from-[#6B4423] to-[#4A2F1A] p-6 rounded-2xl">
                        <BarChart3
                          className="w-12 h-12 text-[#FAF8F4]"
                          strokeWidth={2.5}
                        />
                      </div>
                    </motion.div>

                    <h2 className="text-3xl font-bold text-[#6B4423] mb-3 group-hover:text-[#4A2F1A] transition-colors">
                      الإحصائيات
                    </h2>

                    <p className="text-[#6B4423]/70 text-lg leading-relaxed">
                      تابع تقدمك وإنجازاتك واكتشف أكثر القراء نشاطاً
                    </p>

                    {/* Animated arrow */}
                    <motion.div
                      className="mt-6 flex items-center justify-center gap-2 text-[#D4A574] font-semibold"
                      whileHover={{ gap: 16 }}
                    >
                      <span>استكشف الآن</span>
                      <motion.span
                        className="text-2xl"
                        animate={{ x: [0, -5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ←
                      </motion.span>
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Footer tagline with wave animation */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.p
              className="text-[#6B4423]/50 text-sm font-medium"
              animate={{
                textShadow: [
                  "0 0 0px rgba(212, 165, 116, 0)",
                  "0 0 10px rgba(212, 165, 116, 0.3)",
                  "0 0 0px rgba(212, 165, 116, 0)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✨ كل صفحة تقرأها هي خطوة نحو النور ✨
            </motion.p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
