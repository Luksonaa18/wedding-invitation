"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";


const liner = {
  backgroundColor: "#C2A682",
  backgroundImage:
    "linear-gradient(180deg, rgba(58,38,20,.35), rgba(58,38,20,0) 60%), repeating-linear-gradient(135deg, rgba(255,255,255,.14) 0 2px, transparent 2px 9px)",
};


const wax = {
  background:
    "radial-gradient(circle at 32% 28%, #C98B77 0%, #A15C4B 40%, #743A2F 100%)",
  borderRadius: "52% 48% 51% 49% / 49% 52% 48% 51%",
  boxShadow:
    "inset 0 2px 3px rgba(255,255,255,.28), inset 0 -3px 4px rgba(0,0,0,.28)",
  textShadow: "0 1px 0 rgba(0,0,0,.35)",
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGone, setIsGone] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);

  
  useEffect(() => {
    if (isGone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isGone]);

  if (isGone) return null;

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.06 : 1 }}
        transition={{ duration: 1, delay: isOpen ? 2.8 : 0, ease: "easeInOut" }}
        onAnimationComplete={() => {
          if (isOpen) setIsGone(true);
        }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, #FBF7F0 0%, #F5F0E8 55%, #E8DCC9 100%)",
        }}
      >
        
        <div aria-hidden className="absolute inset-0 opacity-30">
          <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-[#D9C7AD] blur-[100px]" />
          <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-[#D9C7AD] blur-[100px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -10 : 0 }}
            transition={{ duration: isOpen ? 0.4 : 1 }}
            className="mb-12 text-[10px] uppercase tracking-[0.5em] text-[#9B8265]"
          >
            გიწვევთ ჩვენს ქორწილში
          </motion.p>

          {/* Envelope */}
          <div className="relative">
            {/* Ground shadow */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0.5, scaleX: 1 }}
              animate={
                isOpen
                  ? { opacity: 0 }
                  : { opacity: [0.5, 0.3, 0.5], scaleX: [1, 0.9, 1] }
              }
              transition={
                isOpen
                  ? { duration: 0.6 }
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute inset-x-[10%] -bottom-6 h-6 rounded-[50%] bg-[#8C7258] blur-xl"
            />

            {/* Idle float */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: isOpen ? 0 : [0, -8, 0] }}
              transition={
                isOpen
                  ? { duration: 0.6 }
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <motion.button
                onClick={() => setIsOpen(true)}
                disabled={isOpen}
                aria-label="Open wedding invitation"
                whileHover={isOpen ? undefined : { scale: 1.03 }}
                whileTap={isOpen ? undefined : { scale: 0.98 }}
                className={`relative block h-[210px] w-[310px] outline-none focus-visible:ring-2 focus-visible:ring-[#B69A78] focus-visible:ring-offset-8 focus-visible:ring-offset-[#F5F0E8] sm:h-[250px] sm:w-[370px] ${
                  isOpen ? "cursor-default" : "cursor-pointer"
                }`}
                style={{ perspective: "1000px" }}
              >
                {/* Back panel with lining */}
                <div className="absolute inset-0 z-[1]" style={liner} />

                {/* Invitation card (slides out from the pocket) */}
                <motion.div
                  initial={{ y: "0%", scale: 1 }}
                  animate={{
                    y: isOpen ? "-70%" : "0%",
                    scale: isOpen ? 1.04 : 1,
                  }}
                  transition={{
                    duration: 1.2,
                    delay: isOpen ? 0.75 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-[8%] top-[8%] z-[3] h-[85%] w-[84%] shadow-xl"
                  style={{
                    background:
                      "linear-gradient(160deg, #FFFEFB 0%, #F9F2E6 100%)",
                  }}
                >
                  <div className="absolute inset-[7px] flex flex-col items-center justify-center border border-[#E4D3BA]">
                    <span className="font-serif text-3xl italic text-[#8C7258]">
                      N & M
                    </span>

                    <div className="my-3 flex items-center gap-2">
                      <span className="h-px w-8 bg-[#C6AA87]" />
                      <span className="h-1 w-1 rotate-45 bg-[#C6AA87]" />
                      <span className="h-px w-8 bg-[#C6AA87]" />
                    </div>

                    <span className="text-[8px] uppercase tracking-[0.35em] text-[#9B8265]">
                      Together forever
                    </span>
                  </div>
                </motion.div>

                {/* Front pocket: left / right / bottom folds */}
                <svg
                  aria-hidden
                  viewBox="0 0 370 250"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
                >
                  <defs>
                    <linearGradient id="pk-l" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#F0E5D5" />
                      <stop offset="1" stopColor="#DFCCB5" />
                    </linearGradient>
                    <linearGradient id="pk-r" x1="1" y1="0" x2="0" y2="0">
                      <stop offset="0" stopColor="#EADCC8" />
                      <stop offset="1" stopColor="#DAC6AE" />
                    </linearGradient>
                    <linearGradient id="pk-b" x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0" stopColor="#D2BCA0" />
                      <stop offset="1" stopColor="#E2D0B8" />
                    </linearGradient>
                    <filter
                      id="pk-blur"
                      x="-10%"
                      y="-10%"
                      width="120%"
                      height="130%"
                    >
                      <feGaussianBlur stdDeviation="4" />
                    </filter>
                  </defs>

                  <polygon points="0,0 185,142.5 0,250" fill="url(#pk-l)" />
                  <polygon points="370,0 185,142.5 370,250" fill="url(#pk-r)" />
                  <polyline
                    points="0,0 185,142.5 370,0"
                    fill="none"
                    stroke="#8C7258"
                    strokeOpacity=".22"
                    vectorEffect="non-scaling-stroke"
                  />
                  <polygon points="0,250 185,120 370,250" fill="url(#pk-b)" />

                  {/* Shadow the closed flap casts on the pocket */}
                  <motion.polygon
                    points="0,6 370,6 185,156"
                    fill="#5A3D22"
                    filter="url(#pk-blur)"
                    initial={{ opacity: 0.22 }}
                    animate={{ opacity: isOpen ? 0 : 0.22 }}
                    transition={{ duration: 0.3 }}
                  />

                  <polyline
                    points="0,250 185,120 370,250"
                    fill="none"
                    stroke="#fff"
                    strokeOpacity=".6"
                    vectorEffect="non-scaling-stroke"
                  />
                  <rect
                    width="370"
                    height="250"
                    fill="none"
                    stroke="#8C7258"
                    strokeOpacity=".25"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Flap: real 3D flip, outside face + lined inside face */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: isOpen ? 180 : 0 }}
                  transition={{
                    duration: 0.8,
                    delay: isOpen ? 0.2 : 0,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  onUpdate={(latest) => {
                    // once it passes 90°, tuck the flap behind the card
                    if (Number(latest.rotateX) > 90) setFlapBehind(true);
                  }}
                  className={`absolute inset-0 ${
                    flapBehind ? "z-[2]" : "z-[5]"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    originX: 0.5,
                    originY: 0,
                  }}
                >
                  {/* Outside */}
                  <div
                    className="absolute inset-0"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 370 250"
                      preserveAspectRatio="none"
                      className="h-full w-full"
                    >
                      <defs>
                        <linearGradient
                          id="flap-out"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0" stopColor="#D8C5A9" />
                          <stop offset="1" stopColor="#C3AA8A" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points="0,0 370,0 185,150"
                        fill="url(#flap-out)"
                        stroke="#8C7258"
                        strokeOpacity=".3"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>

                  {/* Inside */}
                  <div
                    className="absolute inset-0"
                    style={{
                      ...liner,
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      clipPath: "polygon(0 0, 100% 0, 50% 60%)",
                    }}
                  />
                </motion.div>

                {/* Wax seal: cracks in half when opened */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-[57%] z-[6] h-14 w-14 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    filter: "drop-shadow(0 3px 4px rgba(70,30,20,.45))",
                  }}
                >
                  {[-1, 1].map((dir) => (
                    <motion.div
                      key={dir}
                      animate={
                        isOpen
                          ? { x: dir * 14, y: 16, rotate: dir * 24, opacity: 0 }
                          : { x: 0, y: 0, rotate: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.5, ease: "easeIn" }}
                      className="absolute inset-0 flex items-center justify-center font-serif text-[15px] italic text-[#F6E8D4]"
                      style={{
                        ...wax,
                        clipPath:
                          dir < 0 ? "inset(0 49.5% 0 0)" : "inset(0 0 0 49.5%)",
                      }}
                    >
                      <span className="absolute inset-[5px] rounded-full border border-[#F6E8D4]/30" />
                      N&M
                    </motion.div>
                  ))}
                </div>
              </motion.button>
            </motion.div>
          </div>

          
          <div className="relative mt-16 h-20 w-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 10 : 0 }}
              transition={{ delay: isOpen ? 0 : 0.8, duration: 0.4 }}
              className="absolute inset-x-0 top-0 flex flex-col items-center gap-3"
            >
              <span className="text-[9px] uppercase tracking-[0.4em] text-[#9B8265]">
                დააწექი გასახსნელად
              </span>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-8 w-px bg-[#B69A78]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 10 }}
              transition={{ delay: isOpen ? 1.4 : 0, duration: 1 }}
              className="absolute inset-x-0 top-1 whitespace-nowrap text-center font-serif text-2xl italic text-[#8C7258]"
            >
              Nika & Mariam
            </motion.p>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  );
};

export default Header;
