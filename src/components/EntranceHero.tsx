import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX, Compass, FastForward } from 'lucide-react';
import { bohemiaAudio } from '../utils/ambientAudio';

interface EntranceHeroProps {
  onEnterWorld: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export const EntranceHero: React.FC<EntranceHeroProps> = ({
  onEnterWorld,
  audioEnabled,
  onToggleAudio,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  const handleOpenGate = () => {
    if (isOpening) return;
    setIsOpening(true);
    bohemiaAudio.playGateSound();
    window.setTimeout(() => {
      onEnterWorld();
    }, 1050);
  };

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-[#0e120f] select-none"
      aria-label="进入1403年波西米亚"
    >
      {/* Background: Rain-washed 15th-century Bohemian countryside with subtle parallax */}
      <motion.div
        className="absolute inset-[-3%] bg-cover bg-center"
        style={{
          backgroundImage: "url('./images/hero-bohemia.jpg')",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: mouseOffset.x * -16,
                y: mouseOffset.y * -10,
                scale: isOpening ? 1.12 : 1.04,
              }
        }
        transition={{
          x: { type: 'spring', stiffness: 45, damping: 24 },
          y: { type: 'spring', stiffness: 45, damping: 24 },
          scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
        }}
      />

      {/* Atmospheric cinematic shading & moody forest/earth vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(16, 19, 15, 0.18) 0%, rgba(14, 13, 10, 0.62) 64%, rgba(10, 9, 7, 0.92) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#12100d] via-[#12100d]/70 to-transparent" />

      {/* Slow drifting valley mist */}
      <div
        className="pointer-events-none absolute inset-0 animate-mist mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle at 28% 68%, rgba(229, 216, 188, 0.14) 0%, transparent 48%), radial-gradient(circle at 74% 58%, rgba(203, 185, 148, 0.12) 0%, transparent 45%)',
        }}
      />

      {/* Subtle rain streaks (hidden on mobile & reduced motion for performance) */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 hidden md:block opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(102deg, transparent 0px, transparent 38px, rgba(229, 216, 188, 0.22) 39px, transparent 40px)',
            backgroundSize: '180px 180px',
          }}
        />
      )}

      {/* Top discreet utility controls: Ambient sound (muted by default) + Skip intro */}
      <div className="absolute top-6 inset-x-6 md:inset-x-10 z-30 flex items-center justify-between text-xs tracking-widest text-[#cbb994]/80">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b18d47]" />
          <span className="font-display uppercase tracking-[0.25em] text-[#cbb994]/90">
            Anno Domini 1403 · Sázava
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleAudio}
            className="flex items-center gap-2 border border-[#b18d47]/30 bg-[#14110d]/65 px-3 py-1.5 text-[#e5d8bc] backdrop-blur-sm transition hover:border-[#b18d47]/70 hover:bg-[#1e1913]/85 cursor-pointer"
            title={audioEnabled ? '关闭环境音' : '开启雨后乡村环境音'}
          >
            {audioEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#cfb06d]" /> : <VolumeX className="h-3.5 w-3.5 text-[#9f8c69]" />}
            <span className="hidden sm:inline">{audioEnabled ? '环境音：开启' : '环境音：静音'}</span>
          </button>

          <button
            type="button"
            onClick={onEnterWorld}
            className="flex items-center gap-1.5 border border-[#cbb994]/25 bg-[#14110d]/55 px-3 py-1.5 text-[#cbb994] backdrop-blur-sm transition hover:border-[#cbb994]/60 hover:text-[#f3ead6] cursor-pointer"
          >
            <FastForward className="h-3.5 w-3.5" />
            <span>跳过开场</span>
          </button>
        </div>
      </div>

      {/* Centerpiece Emblem & Title */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -16 : 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 font-display text-xs sm:text-sm uppercase tracking-[0.42em] text-[#cfb06d]/90">
            Kingdom of Bohemia · 15th Century
          </p>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-semibold tracking-[0.22em] text-[#f3ead6] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
            BOHEMIA
          </h1>

          <div className="mx-auto my-5 flex items-center justify-center gap-4">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#b18d47]/75" />
            <span className="font-display text-[11px] sm:text-sm uppercase tracking-[0.34em] text-[#e5d8bc]/90">
              A LIVING MEDIEVAL WORLD
            </span>
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#b18d47]/75" />
          </div>

          <p className="mt-6 font-serif-body text-xl sm:text-2xl md:text-3xl tracking-[0.12em] text-[#e5d8bc]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            「这里没有传奇，只有活着的人。」
          </p>

          <p className="mx-auto mt-4 max-w-xl text-xs sm:text-sm leading-relaxed text-[#cbb994]/80">
            公元 1403 年，瓦茨拉夫四世身陷囹圄，战火掠过萨扎瓦河谷。
            推开木门，步入拉泰的石墙、塔尔木堡的松林、莎邵修道院的钟声与普通人的命运。
          </p>

          {/* Interactive Gate / Map Entry Control */}
          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={handleOpenGate}
              disabled={isOpening}
              className="group relative inline-flex items-center gap-4 border border-[#b18d47]/65 bg-[#191510]/80 px-9 py-4 text-[#f3ead6] shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-all duration-500 hover:border-[#cfb06d] hover:bg-[#241d15]/95 cursor-pointer"
            >
              {/* Corner antique rivets */}
              <span className="pointer-events-none absolute top-1 left-1 h-1.5 w-1.5 border-t border-l border-[#cfb06d]/70" />
              <span className="pointer-events-none absolute top-1 right-1 h-1.5 w-1.5 border-t border-r border-[#cfb06d]/70" />
              <span className="pointer-events-none absolute bottom-1 left-1 h-1.5 w-1.5 border-b border-l border-[#cfb06d]/70" />
              <span className="pointer-events-none absolute bottom-1 right-1 h-1.5 w-1.5 border-b border-r border-[#cfb06d]/70" />

              <Compass className="h-5 w-5 text-[#cfb06d] transition-transform duration-700 group-hover:rotate-45" />
              <span className="font-display text-sm sm:text-base tracking-[0.26em]">
                推开木门 · 步入波西米亚
              </span>
            </button>

            <span className="mt-3 text-[11px] tracking-[0.18em] text-[#9f8c69]/75">
              艺术化历史复原场景 · 15世纪波西米亚雨后乡村
            </span>
          </div>
        </motion.div>
      </div>

      {/* Heavy Oak Timber Gate Opening Transition Overlay */}
      <AnimatePresence>
        {isOpening && (
          <div className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: ['0%', '0%', '-100%'] }}
              transition={{ duration: 1.05, times: [0, 0.35, 1], ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-1/2 border-r-2 border-[#b18d47]/50 bg-gradient-to-r from-[#120e0a] via-[#1f1811] to-[#271f16] shadow-2xl flex items-center justify-end pr-6"
            >
              <div className="h-24 w-2 rounded-full bg-[#b18d47]/50" />
            </motion.div>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: ['0%', '0%', '100%'] }}
              transition={{ duration: 1.05, times: [0, 0.35, 1], ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-1/2 border-l-2 border-[#b18d47]/50 bg-gradient-to-l from-[#120e0a] via-[#1f1811] to-[#271f16] shadow-2xl flex items-center justify-start pl-6"
            >
              <div className="h-24 w-2 rounded-full bg-[#b18d47]/50" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
