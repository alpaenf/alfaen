'use client';

import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import Image from 'next/image';
import { SiLaravel, SiNextdotjs, SiReact, SiTypescript } from 'react-icons/si';

interface HeroOrbitProps {
  isId: boolean;
}

interface OrbitBadge {
  id: string;
  label: string;
  icon: typeof SiNextdotjs;
  iconClass: string;
  angleDeg: number;
  tiltDeg: number;
  rx: number;
  ry: number;
  speed: number;
  bobOffset: number;
  bobAmp: number;
}

const ORBIT_PRIMARY_TILT = -16;
const ORBIT_SECONDARY_TILT = 24;

// Real stack verified from src/data/projects.ts and src/data/experience.ts
// Phases locked with equal speed so minimum pairwise distance stays >= 30% of stage width
const INITIAL_BADGES: OrbitBadge[] = [
  {
    id: 'nextjs',
    label: 'Next.js',
    icon: SiNextdotjs,
    iconClass: 'text-slate-900 dark:text-white',
    angleDeg: 0,
    tiltDeg: ORBIT_PRIMARY_TILT,
    rx: 45,
    ry: 18,
    speed: 0.15,
    bobOffset: 0,
    bobAmp: 6,
  },
  {
    id: 'react',
    label: 'React',
    icon: SiReact,
    iconClass: 'text-sky-600 dark:text-sky-400',
    angleDeg: 180,
    tiltDeg: ORBIT_PRIMARY_TILT,
    rx: 45,
    ry: 18,
    speed: 0.15,
    bobOffset: 1.8,
    bobAmp: 5,
  },
  {
    id: 'typescript',
    label: 'TS',
    icon: SiTypescript,
    iconClass: 'text-blue-700 dark:text-blue-400',
    angleDeg: 25,
    tiltDeg: ORBIT_SECONDARY_TILT,
    rx: 46,
    ry: 22,
    speed: 0.15,
    bobOffset: 3.1,
    bobAmp: 6,
  },
  {
    id: 'laravel',
    label: 'Laravel',
    icon: SiLaravel,
    iconClass: 'text-red-600 dark:text-red-400',
    angleDeg: 205,
    tiltDeg: ORBIT_SECONDARY_TILT,
    rx: 46,
    ry: 22,
    speed: 0.15,
    bobOffset: 4.5,
    bobAmp: 5,
  },
];

function projectEllipse(angleRad: number, rx: number, ry: number, tiltDeg: number) {
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const ex = rx * Math.cos(angleRad);
  const ey = ry * Math.sin(angleRad);
  const px = ex * cosT - ey * sinT;
  const py = ex * sinT + ey * cosT;
  // depth > 0 passes in front of the sphere; <= 0 passes behind
  const depth = Math.sin(angleRad);
  return { x: 50 + px, y: 50 + py, depth };
}

export default function HeroOrbit({ isId }: HeroOrbitProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotPrimaryRef = useRef<HTMLDivElement | null>(null);
  const dotPrimaryBackRef = useRef<HTMLDivElement | null>(null);
  const dotSecondaryRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef(0);

  const isPaused = Boolean(prefersReducedMotion);

  // 3D pointer tilt (fine pointers only)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 18, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 140, damping: 18, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || isPaused || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 18);
    rawRotateX.set(-ny * 18);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  useAnimationFrame((_, delta) => {
    if (isPaused) return;
    elapsedRef.current += Math.min(delta, 50) / 1000;
    const t = elapsedRef.current;

    // Orbiting satellite nodes on primary crimson ring
    if (dotPrimaryRef.current) {
      const a = 0.65 + t * 0.65;
      const p = projectEllipse(a, 45.6, 17, ORBIT_PRIMARY_TILT);
      dotPrimaryRef.current.style.left = `${p.x}%`;
      dotPrimaryRef.current.style.top = `${p.y}%`;
      dotPrimaryRef.current.style.zIndex = p.depth > 0 ? '30' : '5';
      const tz = p.depth > 0 ? 28 : -24;
      const s = 0.8 + (p.depth + 1) * 0.22;
      dotPrimaryRef.current.style.transform = `translate(-50%, -50%) translateZ(${tz}px) scale(${s.toFixed(3)})`;
      dotPrimaryRef.current.style.opacity = p.depth > 0 ? '1' : '0.6';
    }

    if (dotPrimaryBackRef.current) {
      const a = 0.65 + Math.PI + t * 0.65;
      const p = projectEllipse(a, 45.6, 17, ORBIT_PRIMARY_TILT);
      dotPrimaryBackRef.current.style.left = `${p.x}%`;
      dotPrimaryBackRef.current.style.top = `${p.y}%`;
      dotPrimaryBackRef.current.style.zIndex = p.depth > 0 ? '30' : '5';
      const tz = p.depth > 0 ? 28 : -24;
      const s = 0.72 + (p.depth + 1) * 0.2;
      dotPrimaryBackRef.current.style.transform = `translate(-50%, -50%) translateZ(${tz}px) scale(${s.toFixed(3)})`;
      dotPrimaryBackRef.current.style.opacity = p.depth > 0 ? '0.95' : '0.5';
    }

    // Orbiting node on secondary slate ring
    if (dotSecondaryRef.current) {
      const a = 2.4 - t * 0.48;
      const p = projectEllipse(a, 44.5, 20.5, ORBIT_SECONDARY_TILT);
      dotSecondaryRef.current.style.left = `${p.x}%`;
      dotSecondaryRef.current.style.top = `${p.y}%`;
      dotSecondaryRef.current.style.zIndex = p.depth > 0 ? '30' : '5';
      const tz = p.depth > 0 ? 26 : -22;
      const s = 0.75 + (p.depth + 1) * 0.2;
      dotSecondaryRef.current.style.transform = `translate(-50%, -50%) translateZ(${tz}px) scale(${s.toFixed(3)})`;
      dotSecondaryRef.current.style.opacity = p.depth > 0 ? '0.95' : '0.45';
    }

    // Floating 3D tech medallions
    INITIAL_BADGES.forEach((badge, idx) => {
      const el = badgeRefs.current[idx];
      if (!el) return;
      const a = (badge.angleDeg * Math.PI) / 180 + t * badge.speed;
      const p = projectEllipse(a, badge.rx, badge.ry, badge.tiltDeg);
      const bob = Math.sin(t * 1.6 + badge.bobOffset) * badge.bobAmp;
      const scale = 0.84 + (p.depth + 1) * 0.14;
      const inFront = p.depth >= -0.15;
      const tz = inFront ? 34 : -26;

      el.style.left = `${p.x}%`;
      el.style.top = `${p.y}%`;
      el.style.zIndex = inFront ? '30' : '5';
      el.style.transform = `translate(-50%, calc(-50% + ${bob.toFixed(2)}px)) translateZ(${tz}px) scale(${scale.toFixed(3)})`;
      el.style.opacity = inFront ? '1' : '0.55';
    });
  });

  // Compute SSR-safe initial positions matching frame 0
  const initPrimaryDot = projectEllipse(0.65, 45.6, 17, ORBIT_PRIMARY_TILT);
  const initPrimaryDotBack = projectEllipse(0.65 + Math.PI, 45.6, 17, ORBIT_PRIMARY_TILT);
  const initSecondaryDot = projectEllipse(2.4, 44.5, 20.5, ORBIT_SECONDARY_TILT);

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-[min(82vw,280px)] sm:w-[340px] lg:w-[395px] xl:w-[425px] aspect-square mx-auto select-none"
        style={{ perspective: '1100px' }}
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full"
        >
          {/* Back orbital arcs (behind the portrait sphere, z-0) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 460 460"
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
            style={{ transform: 'translateZ(-4px)' }}
            fill="none"
          >
            <g transform={`rotate(${ORBIT_PRIMARY_TILT} 230 230)`}>
              <path
                d="M 20 230 A 210 78 0 0 1 440 230"
                className="stroke-red-600/45 dark:stroke-red-400/50"
                strokeWidth="1.5"
              />
            </g>
            <g transform={`rotate(${ORBIT_SECONDARY_TILT} 230 230)`}>
              <path
                d="M 25 230 A 205 94 0 0 1 435 230"
                className="stroke-slate-400/55 dark:stroke-slate-500/50"
                strokeWidth="1.25"
                strokeDasharray="5 7"
              />
            </g>
          </svg>

          {/* Subtle ambient base shadow beneath floating sphere */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 bottom-[8%] w-[54%] h-[6%] rounded-full bg-slate-900/15 dark:bg-black/45 blur-md pointer-events-none z-0"
            style={{ transform: 'translateX(-50%) translateZ(-12px)' }}
          />

          {/* Circular Portrait Sphere (z-10) */}
          <div
            className="absolute left-1/2 top-1/2 w-[66%] h-[66%] z-10 rounded-full overflow-hidden border-[3px] border-white dark:border-slate-800 shadow-2xl shadow-slate-900/20 dark:shadow-black/60 bg-slate-100 dark:bg-slate-800"
            style={{ transform: 'translate(-50%, -50%) translateZ(0px)' }}
          >
            <Image
              src="/saya.png"
              alt={
                isId
                  ? 'Potret Mukhammad Alfaen Fadillah mengenakan jaket Teknik Informatika UNSOED'
                  : 'Portrait of Mukhammad Alfaen Fadillah wearing the Informatics UNSOED jacket'
              }
              width={960}
              height={965}
              priority
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 640px) 185px, (max-width: 1024px) 232px, 278px"
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle spherical rim lighting so the circle reads with real 3D volume */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-slate-900/15 dark:ring-white/15"
              style={{
                background:
                  'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.20) 0%, transparent 45%, rgba(15,23,42,0.18) 100%)',
              }}
            />
          </div>

          {/* Front orbital arcs (in front of the portrait sphere, z-20) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 460 460"
            className="absolute inset-0 w-full h-full z-20 pointer-events-none"
            style={{ transform: 'translateZ(14px)' }}
            fill="none"
          >
            <g transform={`rotate(${ORBIT_PRIMARY_TILT} 230 230)`}>
              <path
                d="M 440 230 A 210 78 0 0 1 20 230"
                className="stroke-red-600/80 dark:stroke-red-400/85"
                strokeWidth="1.75"
              />
            </g>
            <g transform={`rotate(${ORBIT_SECONDARY_TILT} 230 230)`}>
              <path
                d="M 435 230 A 205 94 0 0 1 25 230"
                className="stroke-slate-600/60 dark:stroke-slate-300/55"
                strokeWidth="1.25"
                strokeDasharray="5 7"
              />
            </g>
          </svg>

          {/* Orbiting 3D satellite spheres */}
          <div
            ref={dotPrimaryRef}
            aria-hidden="true"
            className="absolute w-3.5 h-3.5 rounded-full bg-red-600 dark:bg-red-500 border-2 border-white dark:border-slate-900 shadow-md shadow-red-600/40 pointer-events-none"
            style={{
              left: `${initPrimaryDot.x}%`,
              top: `${initPrimaryDot.y}%`,
              zIndex: initPrimaryDot.depth > 0 ? 30 : 5,
              transform: `translate(-50%, -50%) translateZ(${initPrimaryDot.depth > 0 ? 28 : -24}px)`,
            }}
          />
          <div
            ref={dotPrimaryBackRef}
            aria-hidden="true"
            className="absolute w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-slate-100 border border-white dark:border-slate-900 shadow-sm pointer-events-none"
            style={{
              left: `${initPrimaryDotBack.x}%`,
              top: `${initPrimaryDotBack.y}%`,
              zIndex: initPrimaryDotBack.depth > 0 ? 30 : 5,
              transform: `translate(-50%, -50%) translateZ(${initPrimaryDotBack.depth > 0 ? 28 : -24}px)`,
            }}
          />
          <div
            ref={dotSecondaryRef}
            aria-hidden="true"
            className="absolute w-2.5 h-2.5 rounded-full bg-red-500/90 dark:bg-red-400 border border-white dark:border-slate-900 pointer-events-none"
            style={{
              left: `${initSecondaryDot.x}%`,
              top: `${initSecondaryDot.y}%`,
              zIndex: initSecondaryDot.depth > 0 ? 30 : 5,
              transform: `translate(-50%, -50%) translateZ(${initSecondaryDot.depth > 0 ? 26 : -22}px)`,
            }}
          />

          {/* Floating 3D tech medallions (real stack from projects.ts) */}
          {INITIAL_BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            const initPos = projectEllipse(
              (badge.angleDeg * Math.PI) / 180,
              badge.rx,
              badge.ry,
              badge.tiltDeg
            );
            const inFront = initPos.depth >= -0.15;
            return (
              <div
                key={badge.id}
                ref={(el) => {
                  badgeRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="absolute inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-slate-300 dark:border-slate-600 shadow-lg shadow-slate-900/12 dark:shadow-black/45 pointer-events-none whitespace-nowrap"
                style={{
                  left: `${initPos.x}%`,
                  top: `${initPos.y}%`,
                  zIndex: inFront ? 30 : 5,
                  transform: `translate(-50%, -50%) translateZ(${inFront ? 34 : -26}px) scale(${(0.84 + (initPos.depth + 1) * 0.14).toFixed(3)})`,
                  opacity: inFront ? 1 : 0.55,
                }}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${badge.iconClass}`} />
                <span className="text-[11px] sm:text-xs font-semibold text-slate-900 dark:text-slate-100 leading-none">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
