import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export function PottedMonstera({ className = '' }: { className?: string }) {
  const [burst, setBurst] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`relative cursor-pointer select-none ${className}`}
      onClick={() => {
        setBurst(true);
        window.setTimeout(() => setBurst(false), 900);
      }}
      animate={burst && !reducedMotion ? { rotate: [0, -2.5, 2, -1, 0] } : { rotate: 0 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: 'bottom center' }}
      title="Leafy potted plant"
    >
      <svg
        viewBox="0 0 116 142"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="terracottaPotBody" x1="37" y1="103" x2="79" y2="103" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CE8563" />
            <stop offset="32%" stopColor="#BD704F" />
            <stop offset="78%" stopColor="#A55C3D" />
            <stop offset="100%" stopColor="#8E4B30" />
          </linearGradient>
          <linearGradient id="terracottaRim" x1="34" y1="94" x2="82" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D89270" />
            <stop offset="50%" stopColor="#C17554" />
            <stop offset="100%" stopColor="#9C5437" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Contact Shadow */}
        <ellipse cx="58" cy="139.2" rx="22" ry="2.5" fill="#1C1917" fillOpacity="0.2" />

        {/* Back Left Stem & Leaf — Continuous Gentle Breeze */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.4, 2.2, -2.4] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '56px 96px' }}
        >
          <path d="M56 96 C49 74, 38 56, 24 44" stroke="#364D27" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M24 44 C10 40, 6 54, 16 65 C24 72, 38 66, 39 54 C39 47, 32 44, 24 44 Z" fill="#4B6A34" />
          {/* Sunlit Leaf Half & Natural Veins */}
          <path d="M24 44 C32 44, 39 47, 39 54 C38 60, 31 64, 21 63 C23 56, 24 50, 24 44 Z" fill="#5D7F43" fillOpacity="0.55" />
          <path d="M24 44 C24 52, 23 58, 20 64" stroke="#2F4421" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
          <path d="M24 49 L16 53 M23 54 L33 52 M22 58 L16 60" stroke="#78995C" strokeWidth="0.65" strokeOpacity="0.45" strokeLinecap="round" />
        </motion.g>

        {/* Tall Center-Left Leaf — Continuous Staggered Breeze */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-1.8, 2.4, -1.8] }}
          transition={{ duration: 5.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '57px 96px' }}
        >
          <path d="M57 96 C54 68, 49 42, 46 18" stroke="#374F27" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M46 18 C30 16, 26 32, 36 45 C44 54, 58 49, 60 36 C61 26, 55 20, 46 18 Z" fill="#3E5A2C" />
          <path d="M46 18 C55 20, 61 26, 60 36 C59 44, 52 48, 47 46 C46 37, 45 28, 46 18 Z" fill="#4E7038" fillOpacity="0.6" />
          <path d="M46 18 C45 28, 46 37, 47 45" stroke="#293D1D" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
          <path d="M46 25 L36 29 M46 31 L56 28 M46 37 L38 41 M47 38 L55 37" stroke="#78995C" strokeWidth="0.65" strokeOpacity="0.42" strokeLinecap="round" />
        </motion.g>

        {/* Tall Center-Right Leaf — Continuous Staggered Breeze */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [2.2, -2.0, 2.2] }}
          transition={{ duration: 4.9, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '59px 96px' }}
        >
          <path d="M59 96 C64 68, 70 42, 73 22" stroke="#456132" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M73 22 C88 18, 94 34, 83 47 C75 56, 62 50, 61 38 C60 28, 65 23, 73 22 Z" fill="#5A7A41" />
          <path d="M73 22 C65 23, 60 28, 61 38 C61 45, 66 49, 71 48 C72 40, 73 32, 73 22 Z" fill="#486632" fillOpacity="0.45" />
          <path d="M73 22 C73 32, 72 40, 71 47" stroke="#354C25" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
          <path d="M73 29 L84 31 M72 36 L64 36 M72 40 L81 42" stroke="#8CAC70" strokeWidth="0.65" strokeOpacity="0.45" strokeLinecap="round" />
        </motion.g>

        {/* Lower Right Stem & Leaf — Continuous Breeze */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.0, 2.6, -2.0] }}
          transition={{ duration: 4.2, delay: 1.0, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '60px 96px' }}
        >
          <path d="M60 96 C70 78, 84 64, 96 54" stroke="#456132" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M96 54 C109 52, 112 65, 102 74 C94 81, 81 75, 81 64 C81 57, 88 54, 96 54 Z" fill="#68894C" />
          <path d="M96 54 C88 54, 81 57, 81 64 C81 70, 85 74, 88 74 C91 68, 93 62, 96 54 Z" fill="#52713A" fillOpacity="0.42" />
          <path d="M96 54 C93 62, 91 68, 88 73" stroke="#3C542A" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
        </motion.g>

        {/* Small Front Sprouting Leaf */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [1.6, -2.2, 1.6] }}
          transition={{ duration: 3.9, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '56px 96px' }}
        >
          <path d="M56 96 C50 83, 44 77, 36 74" stroke="#4F6E39" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M36 74 C27 72, 24 81, 31 87 C36 91, 44 87, 43 80 Z" fill="#739457" />
          <path d="M36 74 L33 83" stroke="#4E6A36" strokeWidth="0.7" strokeOpacity="0.5" strokeLinecap="round" />
        </motion.g>

        {/* Dark Potting Soil Mound Peeking Above Rim */}
        <ellipse cx="58" cy="95" rx="19" ry="3.2" fill="#3D2E22" />
        <circle cx="51" cy="94.5" r="0.8" fill="#D5C8B4" fillOpacity="0.6" />
        <circle cx="63" cy="95" r="0.7" fill="#D5C8B4" fillOpacity="0.5" />

        {/* 3D Shaded Terracotta Pot */}
        <path
          d="M37 103 L79 103 L73 136 C72.6 137.8 71.2 139 69.5 139 L46.5 139 C44.8 139 43.4 137.8 43 136 Z"
          fill="url(#terracottaPotBody)"
        />
        {/* Rim Under-Shadow & Mineral Patina */}
        <path d="M37.5 103 L78.5 103 L78 106 L38 106 Z" fill="#4D2616" fillOpacity="0.22" />
        <path d="M43 108 L46 134" stroke="#FBF9F5" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.22" />
        <ellipse cx="64" cy="126" rx="4.5" ry="2.2" fill="#E8D7C5" fillOpacity="0.14" />
        {/* Terracotta Rim Lip */}
        <rect x="34" y="94" width="48" height="9" rx="2.2" fill="url(#terracottaRim)" />
        <line x1="36" y1="95.3" x2="80" y2="95.3" stroke="#FBF9F5" strokeOpacity="0.25" strokeWidth="0.9" />
      </svg>
    </motion.div>
  );
}

export function EucalyptusVase({ className = '' }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} title="Eucalyptus stems">
      <svg
        viewBox="0 0 74 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path d="M36 74 C32 54, 27 32, 22 12" stroke="#5A6B56" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M38 74 C42 50, 48 30, 53 16" stroke="#5A6B56" strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="22" cy="22" rx="6" ry="4.2" transform="rotate(-24 22 22)" fill="#8EA38E" />
        <ellipse cx="32" cy="34" rx="6.2" ry="4.4" transform="rotate(20 32 34)" fill="#7F9580" />
        <ellipse cx="24" cy="48" rx="6" ry="4.2" transform="rotate(-18 24 48)" fill="#95AA94" />
        <ellipse cx="50" cy="26" rx="5.5" ry="4" transform="rotate(25 50 26)" fill="#8EA38E" />
        <ellipse cx="41" cy="42" rx="6" ry="4.2" transform="rotate(-22 41 42)" fill="#7F9580" />
        <ellipse cx="50" cy="55" rx="5.8" ry="4" transform="rotate(18 50 55)" fill="#95AA94" />
        <path
          d="M30 72 L44 72 L45 81 C51 86, 54 96, 53 110 C52.5 119, 48 125, 43 125 L31 125 C26 125, 21.5 119, 21 110 C20 96, 23 86, 29 81 Z"
          fill="#E5DDD0"
        />
      </svg>
    </div>
  );
}

export function SnakePlant({ className = '' }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={`select-none ${className}`} title="Snake plant">
      <svg
        viewBox="0 0 86 132"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="stonePlanter" x1="23" y1="90" x2="63" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4EFE4" />
            <stop offset="40%" stopColor="#E9E0D1" />
            <stop offset="100%" stopColor="#CFC3B2" />
          </linearGradient>
        </defs>

        <ellipse cx="43" cy="130.5" rx="19" ry="2.2" fill="#1C1917" fillOpacity="0.2" />

        {/* Left Outer Blade with Variegated Edge — Continuous Gentle Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.0, 1.8, -2.0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '33px 90px' }}
        >
          <path d="M32 90 C24 72, 18 54, 18 40 C24 50, 30 68, 35 90 Z" fill="#63804B" />
          <path d="M18 40 C20 53, 25 71, 32 90" stroke="#A7BE83" strokeWidth="1.1" strokeOpacity="0.7" />
        </motion.g>

        {/* Mid-Left Blade with Mottled Bands */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [1.6, -1.8, 1.6] }}
          transition={{ duration: 5.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '39px 90px' }}
        >
          <path d="M36 90 C30 66, 25 40, 28 18 C34 32, 39 58, 42 90 Z" fill="#466335" />
          <path d="M28 18 C27 38, 31 64, 36 90" stroke="#9CB579" strokeWidth="1" strokeOpacity="0.65" />
          <path d="M28 42 L34 43 M31 58 L37 60 M34 74 L40 75" stroke="#8AA46E" strokeWidth="1.3" strokeOpacity="0.45" strokeLinecap="round" />
        </motion.g>

        {/* Tall Center Blade with Botanical Bands & Edge Highlight */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-1.4, 1.7, -1.4] }}
          transition={{ duration: 5.9, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '45px 90px' }}
        >
          <path d="M42 90 C40 60, 41 28, 46 10 C51 28, 51 60, 48 90 Z" fill="#54743F" />
          <path d="M46 10 C42 29, 41 60, 42 90" stroke="#A8C085" strokeWidth="1.2" strokeOpacity="0.72" />
          <path
            d="M43 30 L48 32 M42 46 L48 48 M42 62 L48 64 M43 77 L48 79"
            stroke="#9BB57D"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Right Blade */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [1.9, -1.5, 1.9] }}
          transition={{ duration: 4.5, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '49px 90px' }}
        >
          <path d="M47 90 C50 66, 57 42, 62 24 C63 44, 57 68, 52 90 Z" fill="#3D562E" />
          <path d="M62 24 C59 44, 54 67, 50 90" stroke="#90AA6F" strokeWidth="1" strokeOpacity="0.65" />
          <path d="M55 46 L60 47 M52 64 L57 65" stroke="#7E9862" strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />
        </motion.g>

        {/* Soil Rim */}
        <ellipse cx="43" cy="90" rx="18" ry="2.2" fill="#3D2E22" />

        {/* Ribbed 3D Stone Planter */}
        <path
          d="M23 90 L63 90 L59 128 C58.8 129.5 57.5 130.5 56 130.5 L30 130.5 C28.5 130.5 27.2 129.5 27 128 Z"
          fill="url(#stonePlanter)"
        />
        {/* Vertical Ceramic Fluting & Specular Ridge */}
        <path
          d="M30 94 L32 126 M37 94 L38 126 M43 94 L43 126 M49 94 L48 126 M56 94 L54 126"
          stroke="#B5AA9B"
          strokeWidth="1"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        <path d="M27 94 L30 126" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="24" y1="90.8" x2="62" y2="90.8" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function TrailingVine({ className = '' }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <svg
        viewBox="0 0 100 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vineStonePot" x1="28" y1="19" x2="68" y2="19" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5EFE3" />
            <stop offset="45%" stopColor="#E6DDD0" />
            <stop offset="100%" stopColor="#CABEA9" />
          </linearGradient>
        </defs>

        {/* Left Cascading String-of-Pearls Strand — Continuous Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.6, 2.8, -2.6] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '36px 24px' }}
        >
          <path d="M36 22 C28 46, 25 78, 30 112 C32 124, 28 134, 25 142" stroke="#456133" strokeWidth="1.35" strokeLinecap="round" />
          {[
            { cx: 29, cy: 48, r: 4.2, fill: '#5D7D46' },
            { cx: 27, cy: 68, r: 4.8, fill: '#4E6C39' },
            { cx: 28, cy: 88, r: 4.4, fill: '#6D8E53' },
            { cx: 30, cy: 108, r: 4.5, fill: '#5D7D46' },
            { cx: 29, cy: 126, r: 3.9, fill: '#4E6C39' },
            { cx: 25, cy: 141, r: 3.2, fill: '#6D8E53' },
          ].map((p, i) => (
            <g key={i}>
              <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.fill} />
              <circle cx={p.cx - p.r * 0.28} cy={p.cy - p.r * 0.28} r={p.r * 0.26} fill="#DCE8C8" fillOpacity="0.45" />
            </g>
          ))}
        </motion.g>

        {/* Right Long Cascading Strand — Continuous Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [2.4, -2.8, 2.4] }}
          transition={{ duration: 5.1, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '58px 24px' }}
        >
          <path d="M58 22 C66 48, 72 78, 66 114 C62 132, 68 144, 73 152" stroke="#456133" strokeWidth="1.35" strokeLinecap="round" />
          {[
            { cx: 64, cy: 44, r: 4.4, fill: '#6D8E53' },
            { cx: 68, cy: 64, r: 4.9, fill: '#5D7D46' },
            { cx: 69, cy: 84, r: 4.6, fill: '#4B6937' },
            { cx: 67, cy: 104, r: 4.7, fill: '#6D8E53' },
            { cx: 65, cy: 124, r: 4.2, fill: '#5D7D46' },
            { cx: 68, cy: 141, r: 3.6, fill: '#4B6937' },
            { cx: 73, cy: 151, r: 2.9, fill: '#6D8E53' },
          ].map((p, i) => (
            <g key={i}>
              <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.fill} />
              <circle cx={p.cx - p.r * 0.28} cy={p.cy - p.r * 0.28} r={p.r * 0.26} fill="#DCE8C8" fillOpacity="0.45" />
            </g>
          ))}
        </motion.g>

        {/* Center Short Strand */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.0, 2.2, -2.0] }}
          transition={{ duration: 3.9, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '48px 24px' }}
        >
          <path d="M48 22 C46 44, 49 68, 46 92" stroke="#456133" strokeWidth="1.25" strokeLinecap="round" />
          {[
            { cx: 47, cy: 54, r: 4, fill: '#4E6C39' },
            { cx: 48, cy: 74, r: 4.3, fill: '#6D8E53' },
            { cx: 46, cy: 91, r: 3.5, fill: '#5D7D46' },
          ].map((p, i) => (
            <g key={i}>
              <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.fill} />
              <circle cx={p.cx - p.r * 0.28} cy={p.cy - p.r * 0.28} r={p.r * 0.26} fill="#DCE8C8" fillOpacity="0.45" />
            </g>
          ))}
        </motion.g>

        {/* Crown Leaves */}
        <path d="M46 16 C40 6, 30 6, 30 13 C30 18, 39 19, 46 16 Z" fill="#5D7D46" />
        <path d="M50 16 C56 5, 67 6, 66 13 C66 18, 57 19, 50 16 Z" fill="#4B6937" />

        {/* 3D Speckled Stoneware Pot Sitting Flush on Shelf (y=48.5) */}
        <path
          d="M28 19 L68 19 L64 46.5 C63.7 47.8 62.6 48.5 61.2 48.5 L34.8 48.5 C33.4 48.5 32.3 47.8 32 46.5 Z"
          fill="url(#vineStonePot)"
        />
        <path d="M28.5 19 L67.5 19 L67 21.5 L29 21.5 Z" fill="#6E5F4E" fillOpacity="0.18" />
        <circle cx="38" cy="30" r="0.7" fill="#9E9281" />
        <circle cx="54" cy="36" r="0.8" fill="#9E9281" />
        <circle cx="43" cy="41" r="0.6" fill="#9E9281" />
        <rect x="26" y="13" width="44" height="6.5" rx="1.8" fill="#E3D9C8" />
        <line x1="28" y1="14.2" x2="68" y2="14.2" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

export function SmallSucculent({ className = '' }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} title="Succulent">
      <svg
        viewBox="0 0 76 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M38 48 C28 44, 20 33, 24 26 C29 22, 36 32, 38 48 Z"
          fill="#879982"
          stroke="#1C1917"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M38 48 C48 44, 56 33, 52 26 C47 22, 40 32, 38 48 Z"
          fill="#7B8E76"
          stroke="#1C1917"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M38 48 C22 48, 12 43, 14 35 C17 30, 28 38, 38 48 Z"
          fill="#97A891"
          stroke="#1C1917"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M38 48 C54 48, 64 43, 62 35 C59 30, 48 38, 38 48 Z"
          fill="#6E8169"
          stroke="#1C1917"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M38 48 C33 34, 33 21, 38 19 C43 21, 43 34, 38 48 Z"
          fill="#A1B29B"
          stroke="#1C1917"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M21 48 L55 48 L52 79 C51.8 80.5 50.5 81.5 49 81.5 L27 81.5 C25.5 81.5 24.2 80.5 24 79 Z"
          fill="#E7DFD3"
          stroke="#1C1917"
          strokeWidth="1.35"
        />
        <circle cx="31" cy="60" r="1" fill="#8C847B" />
        <circle cx="44" cy="67" r="1" fill="#8C847B" />
        <circle cx="36" cy="73" r="0.9" fill="#8C847B" />
      </svg>
    </div>
  );
}

/**
 * Large warm orange tabby cat lounging comfortably on the shelf
 * with its tail gently wagging/swishing over the shelf edge.
 */
export function SleepingCat({ className = '' }: { className?: string }) {
  const [purring, setPurring] = useState(false);
  const reducedMotion = useReducedMotion();

  const triggerPurr = () => {
    setPurring(true);
    window.setTimeout(() => setPurring(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={triggerPurr}
      aria-label="Orange tabby cat sleeping on shelf"
      className={`group relative cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${className}`}
    >
      <AnimatePresence>
        {purring && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: -5 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="font-prose pointer-events-none absolute -top-4 left-12 text-xs italic text-[#8C4A27] whitespace-nowrap"
          >
            purr…
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 215 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="catBodyGrad" x1="110" y1="30" x2="110" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D68249" />
            <stop offset="55%" stopColor="#C46B34" />
            <stop offset="100%" stopColor="#A65323" />
          </linearGradient>
          <radialGradient id="catHeadGrad" cx="50%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#DC8951" />
            <stop offset="70%" stopColor="#C9733B" />
            <stop offset="100%" stopColor="#AF5B28" />
          </radialGradient>
        </defs>

        {/* Continuous Gentle Rising "Z z" Sleep Letters */}
        {!reducedMotion && (
          <g fill="#4A443E" fontFamily="Georgia, serif" fontStyle="italic">
            <motion.text
              x="76"
              y="32"
              fontSize="10"
              animate={{ y: [32, 16, 8], x: [76, 81, 84], opacity: [0, 0.72, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
            >
              z
            </motion.text>
            <motion.text
              x="85"
              y="26"
              fontSize="12.5"
              animate={{ y: [26, 9, 2], x: [85, 91, 95], opacity: [0, 0.65, 0] }}
              transition={{ duration: 3.4, delay: 1.5, repeat: Infinity, ease: 'easeOut' }}
            >
              Z
            </motion.text>
          </g>
        )}

        {/* Realistic Soft Contact Shadow Under Belly & Paws */}
        <ellipse
          cx="96"
          cy="76.5"
          rx="85"
          ry="3.8"
          fill="#1C1917"
          fillOpacity="0.22"
        />

        {/* Continuous Lazy Wagging Orange Tail Draping Over Shelf Edge */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : purring
                ? { rotate: [-4, 15, -9, 13, -4] }
                : { rotate: [-6, 8, -6] }
          }
          transition={{
            duration: purring ? 0.85 : 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '172px 68px' }}
        >
          <path
            d="M172 68 C192 68, 200 82, 193 98 C190 105, 181 106, 178 99"
            stroke="#592F16"
            strokeOpacity="0.22"
            strokeWidth="10.2"
            strokeLinecap="round"
          />
          <path
            d="M172 68 C192 68, 200 82, 193 98 C190 105, 181 106, 178 99"
            stroke="#C9733B"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Tail Tabby Rings & Soft Cream Tip */}
          <path
            d="M188 73 L184 77 M195 85 L189 87 M192 96 L186 95"
            stroke="#94471B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <circle cx="179.5" cy="99.5" r="3.4" fill="#F5E6D3" fillOpacity="0.85" />
        </motion.g>

        {/* Continuous Slow Breathing Torso & Haunch Resting Flush on Shelf */}
        <motion.g
          animate={reducedMotion ? undefined : { scaleY: [1, 1.028, 1] }}
          transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '110px 75px' }}
        >
          <path
            d="M46 75 C42 62, 54 44, 78 36 C106 27, 146 30, 168 45 C180 54, 183 68, 175 75 Z"
            fill="url(#catBodyGrad)"
          />
          {/* Subtle Sunlit Shoulder Fur Highlight */}
          <path
            d="M78 38 C104 30, 140 32, 162 45 C144 37, 110 35, 84 42 Z"
            fill="#E79C65"
            fillOpacity="0.4"
          />

          {/* Soft Cream Belly Fur */}
          <path
            d="M72 74.8 C92 69.2, 122 69.2, 144 74.8 Z"
            fill="#F5E4CE"
            fillOpacity="0.72"
          />

          {/* Layered Ginger Tabby Fur Stripes */}
          <path
            d="M95 36 C97 44, 96 50, 93 55 M113 33 C115 42, 114 48, 111 54 M131 35 C132 43, 131 49, 128 55"
            stroke="#93451A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.58"
          />

          {/* Hind Haunch */}
          <path
            d="M142 75 C140 58, 155 48, 170 54 C179 58, 180 71, 173 75 Z"
            fill="#BA652F"
          />
        </motion.g>

        {/* Cream Stretched Front Paws with Toe Details */}
        <path
          d="M12 73 C12 68, 28 67, 42 70 L42 76 L15 76 C13 76, 12 75, 12 73 Z"
          fill="#F2E1CC"
        />
        <path d="M16 74 L16 76 M20 74 L20 76" stroke="#8C5938" strokeOpacity="0.35" strokeWidth="0.8" strokeLinecap="round" />
        <path
          d="M26 75 C26 70, 42 68, 56 71 L56 77 L29 77 C27 77, 26 76, 26 75 Z"
          fill="#FAF0E2"
        />
        <path d="M30 75 L30 77 M34 75 L34 77" stroke="#8C5938" strokeOpacity="0.35" strokeWidth="0.8" strokeLinecap="round" />

        {/* Head with Subtle Gentle Sleep Drift */}
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -0.8, 0] }}
          transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="54" cy="52" rx="21" ry="18" fill="url(#catHeadGrad)" />
          {/* Soft Cream Cheek & Muzzle */}
          <ellipse cx="53.5" cy="59.5" rx="11.5" ry="7.8" fill="#F7E9D7" fillOpacity="0.92" />

          {/* Forehead Tabby 'M' */}
          <path
            d="M47 41 L50 45 L53.5 41 L57 45 L60 41"
            stroke="#93451A"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.62"
          />

          {/* Ears with Periodic Ambient Sleep Twitch */}
          <motion.g
            animate={
              reducedMotion
                ? undefined
                : purring
                  ? { rotate: [0, -6, 3, 0] }
                  : { rotate: [0, 0, -5, 2, 0] }
            }
            transition={
              purring
                ? { duration: 0.45 }
                : { duration: 1.1, repeat: Infinity, repeatDelay: 4.8, ease: 'easeInOut' }
            }
            style={{ transformOrigin: '54px 40px' }}
          >
            <path d="M36 42 L31 21 L49 34 Z" fill="#C77139" />
            <path d="M58 34 L70 19 L73 41 Z" fill="#C77139" />
            <path d="M36.5 38 L34 26.5 L44.5 34.5 Z" fill="#F2C8B6" fillOpacity="0.9" />
            <path d="M60.5 34.5 L68.5 25 L69.5 37.5 Z" fill="#F2C8B6" fillOpacity="0.9" />
          </motion.g>

          {/* Closed Peaceful Eyes */}
          <path
            d="M41 52 C43.5 55, 47.5 55, 50 52"
            stroke="#3D2212"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M56 52 C58.5 55, 62.5 55, 65 52"
            stroke="#3D2212"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Soft Nose & Whiskers */}
          <path d="M51.5 57.5 L54.5 57.5 L53 59.5 Z" fill="#D47E73" />
          <path
            d="M35 55.5 L22 53.5 M35 59 L22 60"
            stroke="#3D2212"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M71 55.5 L84 53.5 M71 59 L84 60"
            stroke="#3D2212"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </button>
  );
}

/**
 * Cozy brass & woven linen table lamp with realistic warm glow cone.
 */
export function TableLamp({ className = '' }: { className?: string }) {
  const [lampOn, setLampOn] = useState(true);

  return (
    <button
      type="button"
      onClick={() => setLampOn((on) => !on)}
      aria-label={lampOn ? 'Turn table lamp off' : 'Turn table lamp on'}
      title={lampOn ? 'Click to dim lamp' : 'Click to turn lamp on'}
      className={`group relative cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${className}`}
    >
      {/* Soft Ambient Warm Glow Pool on Wall */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 left-1/2 h-44 w-48 -translate-x-1/2 rounded-full bg-[#F5C57A] blur-2xl transition-opacity duration-300 ${
          lampOn ? 'opacity-45' : 'opacity-0'
        }`}
      />
      <svg
        viewBox="0 0 92 146"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lampLight" x1="46" y1="68" x2="46" y2="143" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5C97B" stopOpacity="0.72" />
            <stop offset="1" stopColor="#F5C97B" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="lampShadeOn" cx="50%" cy="62%" r="65%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="55%" stopColor="#FAECD0" />
            <stop offset="100%" stopColor="#E6CFA8" />
          </radialGradient>
          <linearGradient id="lampShadeOff" x1="14" y1="45" x2="78" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFE9DF" />
            <stop offset="55%" stopColor="#E2D9CA" />
            <stop offset="100%" stopColor="#CCC1AF" />
          </linearGradient>
          <linearGradient id="brassStem" x1="43.5" y1="68" x2="48.5" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#947245" />
            <stop offset="40%" stopColor="#DFC08D" />
            <stop offset="100%" stopColor="#85653A" />
          </linearGradient>
          <linearGradient id="brassBase" x1="28" y1="128" x2="64" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#967446" />
            <stop offset="35%" stopColor="#DCBC87" />
            <stop offset="75%" stopColor="#B69260" />
            <stop offset="100%" stopColor="#7C5E35" />
          </linearGradient>
        </defs>

        {/* Warm Downward Light Wash when ON */}
        {lampOn && (
          <path d="M20 68 L72 68 L88 143 L4 143 Z" fill="url(#lampLight)" fillOpacity="0.45" />
        )}

        {/* Base Contact Shadow */}
        <ellipse cx="46" cy="143.5" rx="20" ry="2.4" fill="#1C1917" fillOpacity="0.22" />

        {/* Stepped Brushed Brass Base */}
        <path
          d="M28 139 C28 133, 35 129, 46 129 C57 129, 64 133, 64 139 L64 143 L28 143 Z"
          fill="url(#brassBase)"
        />
        <ellipse cx="46" cy="129.5" rx="7" ry="1.8" fill="#DFC08D" />
        <rect x="43.2" y="68" width="5.6" height="62" fill="url(#brassStem)" />

        {/* Beaded Brass Pull Chain & Acorn Pull */}
        <path
          d="M55 68 L55 86"
          stroke="#8D6E43"
          strokeWidth="1.2"
          strokeDasharray="1.5 1.8"
          strokeLinecap="round"
        />
        <ellipse cx="55" cy="88.5" rx="2.2" ry="3" fill="url(#brassBase)" />

        {/* Woven Linen Lampshade */}
        <path
          d="M24 22 L68 22 L78 68 L14 68 Z"
          fill={lampOn ? 'url(#lampShadeOn)' : 'url(#lampShadeOff)'}
          stroke="#7A6A56"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Subtle Shade Seam Trim & Bottom Rim Shadow */}
        <line x1="24" y1="22" x2="68" y2="22" stroke="#A6957E" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="15" y1="67.2" x2="77" y2="67.2" stroke="#8C7B65" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="35" y1="22" x2="31" y2="68" stroke="#FFFFFF" strokeOpacity={lampOn ? 0.28 : 0.14} strokeWidth="0.9" />

        {/* Brass Finial */}
        <rect x="44" y="20" width="4" height="2" fill="#8C6B3E" />
        <circle cx="46" cy="17.5" r="2.8" fill="url(#brassBase)" />
      </svg>
    </button>
  );
}

/**
 * Tactile ring-bound archival desk calendar on an oiled walnut stand.
 */
export function DeskCalendar({ className = '' }: { className?: string }) {
  const now = new Date();
  const month = now.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = String(now.getDate()).padStart(2, '0');
  const weekday = now.toLocaleString('en-US', { weekday: 'short' });

  return (
    <div
      className={`relative select-none ${className}`}
      title={`${month} ${day} · ${weekday}`}
    >
      {/* Twin Brass Spiral Loops Peeking Above Top Edge */}
      <div aria-hidden="true" className="mx-auto flex w-9 justify-between px-1">
        <span className="h-1.5 w-1.5 rounded-t-full border border-b-0 border-[#7E6038] bg-[#CFAF7A]" />
        <span className="h-1.5 w-1.5 rounded-t-full border border-b-0 border-[#7E6038] bg-[#CFAF7A]" />
      </div>

      {/* Main Paper Block + Stepped Sheet Edges */}
      <div className="relative flex h-[calc(100%-6px)] w-full flex-col justify-between overflow-hidden rounded-[2px] border border-[#C9BFAF] bg-[#FBF9F5] shadow-[0_6px_12px_-4px_rgba(28,25,23,0.18)]">
        {/* Top Terracotta Binding Header */}
        <div className="flex items-center justify-between border-b border-[#6E3619]/25 bg-gradient-to-b from-[#99532E] to-[#834221] px-2 py-1 text-[8.5px] font-medium tracking-[0.14em] text-[#FBF9F5]">
          <span>{month}</span>
          <span className="opacity-85">{weekday}</span>
        </div>

        {/* Large Serif Date Number */}
        <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#FBF9F5] to-[#F4EFE5]">
          <span className="font-display text-2xl leading-none font-medium text-[#1C1917] tabular-nums sm:text-[1.75rem]">
            {day}
          </span>
        </div>

        {/* Stacked Paper Sheets Depth */}
        <div className="h-[2px] w-full border-t border-[#DED4C4] bg-[#F3ECE0]" />
        <div className="h-[2px] w-full border-t border-[#D2C7B5] bg-[#EAE1D2]" />

        {/* Oiled Walnut Cradle Base */}
        <div className="h-2 w-full bg-gradient-to-b from-[#7D6147] to-[#5B4430]" />
      </div>
    </div>
  );
}

/**
 * 3D glazed porcelain espresso cup with rich crema swirl and gently rising steam.
 */
export function CoffeeCup({ className = '' }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} title="Warm cup of coffee">
      <svg
        viewBox="0 0 82 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="porcelainCup" x1="16" y1="30" x2="54" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#F5EFE6" />
            <stop offset="100%" stopColor="#DDD3C3" />
          </linearGradient>
          <radialGradient id="espressoCrema" cx="46%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#4A2B18" />
            <stop offset="68%" stopColor="#6D4126" />
            <stop offset="100%" stopColor="#9C6A44" />
          </radialGradient>
        </defs>

        {/* Saucer Contact Shadow */}
        <ellipse cx="35" cy="71.8" rx="26" ry="2.2" fill="#1C1917" fillOpacity="0.18" />

        {/* Animated Gentle Steam Wisps */}
        <motion.path
          d="M28 22 C25 16, 30 11, 27 5"
          stroke="#9B938A"
          strokeWidth="1.2"
          strokeLinecap="round"
          animate={{ y: [0, -3, 0], opacity: [0.35, 0.78, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M40 20 C37 14, 42 9, 39 3"
          stroke="#9B938A"
          strokeWidth="1.2"
          strokeLinecap="round"
          animate={{ y: [0, -4, 0], opacity: [0.28, 0.72, 0.28] }}
          transition={{ duration: 3.6, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Sculpted Porcelain Handle */}
        <path
          d="M53 34 C65 34, 67 43, 64 51 C61 57, 55 56, 51 54"
          stroke="#D7CCBC"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M53 34 C64 34, 66 42, 63 50"
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* 3D Porcelain Cup Body */}
        <path
          d="M16 30 L54 30 L50 58 C49 63, 44 66, 35 66 C26 66, 21 63, 20 58 Z"
          fill="url(#porcelainCup)"
          stroke="#BFB3A2"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path d="M22 36 L24 58" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />

        {/* Coffee Surface & Crema Rim */}
        <ellipse
          cx="35"
          cy="30.2"
          rx="19"
          ry="4.3"
          fill="#FFFFFF"
          stroke="#C8BCAE"
          strokeWidth="0.9"
        />
        <ellipse cx="35" cy="30.5" rx="17.2" ry="3.4" fill="url(#espressoCrema)" />
        <path
          d="M25 30.2 C29 28.8, 39 28.8, 43 30.2"
          stroke="#D2A77E"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />

        {/* Porcelain Saucer */}
        <path
          d="M8 65 L62 65 C58 69.5, 48 71.5, 35 71.5 C22 71.5, 12 69.5, 8 65 Z"
          fill="#EAE1D3"
          stroke="#BFB3A2"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <ellipse cx="35" cy="65" rx="26.5" ry="1.8" fill="#FBF9F5" />
      </svg>
    </div>
  );
}

/**
 * Museum-matted oak frame with a fine-line archival botanical engraving.
 */
export function WallArtFrameLeft({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative select-none ${className}`}
      title="Botanical archival plate"
    >
      {/* Brass Nail & Hanging Wire */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-1/2 flex h-3.5 w-12 -translate-x-1/2 flex-col items-center"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B89360] shadow-[0_1px_1px_rgba(28,25,23,0.4)] ring-1 ring-[#6E5330]/40" />
        <svg viewBox="0 0 48 12" fill="none" className="h-3 w-12 overflow-visible">
          <path d="M24 0 L6 12 M24 0 L42 12" stroke="#8C7E6D" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[1.5px] border-[6px] border-[#C4AE93] bg-[#FBF9F5] p-2.5 shadow-[0_16px_28px_-12px_rgba(28,25,23,0.32),0_3px_6px_rgba(28,25,23,0.1)] ring-1 ring-[#786148]/30">
        {/* Subtle Glass Reflection & Miter Corner Tone */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/25 via-transparent to-[#1C1917]/[0.04]"
        />
        <div className="relative flex h-full w-full flex-col items-center justify-between border border-[#D4C9B8] bg-[#F3ECE0] p-2 shadow-[inset_0_2px_6px_rgba(28,25,23,0.16)]">
          <svg
            viewBox="0 0 64 78"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Soft Watercolor Wash */}
            <ellipse cx="36" cy="30" rx="14" ry="18" fill="#E3D7C3" fillOpacity="0.55" />
            {/* Fine-Line Botanical Engraving */}
            <path
              d="M25 68 C27 50, 32 32, 39 14"
              stroke="#4D453C"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M28 53 C21 50, 17 44, 18 39 C22 40, 26 45, 28 53 Z"
              fill="#6F7D63"
              fillOpacity="0.28"
              stroke="#4D453C"
              strokeWidth="0.75"
            />
            <path
              d="M31 44 C38 42, 44 37, 45 31 C39 32, 34 37, 31 44 Z"
              fill="#6F7D63"
              fillOpacity="0.34"
              stroke="#4D453C"
              strokeWidth="0.75"
            />
            <path
              d="M34 32 C27 29, 24 23, 25 18 C30 20, 33 25, 34 32 Z"
              fill="#6F7D63"
              fillOpacity="0.24"
              stroke="#4D453C"
              strokeWidth="0.75"
            />
            <path
              d="M37 22 C43 20, 47 16, 48 11 C43 12, 39 16, 37 22 Z"
              fill="#6F7D63"
              fillOpacity="0.28"
              stroke="#4D453C"
              strokeWidth="0.75"
            />
            {/* Delicate Leaf Veins */}
            <path d="M27 50 L20 42 M33 41 L42 34 M32 29 L27 21" stroke="#4D453C" strokeWidth="0.5" strokeOpacity="0.55" />
            <text
              x="32"
              y="75"
              textAnchor="middle"
              fill="#7A7065"
              fontSize="4.5"
              letterSpacing="1.6"
              fontFamily="Georgia, serif"
              fontStyle="italic"
            >
              fig. i
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Museum-matted walnut frame with a minimalist ink horizon wash.
 */
export function WallArtFrameRight({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative select-none ${className}`}
      title="Horizon ink wash study"
    >
      {/* Brass Nail & Hanging Wire */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-1/2 flex h-3.5 w-16 -translate-x-1/2 flex-col items-center"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B89360] shadow-[0_1px_1px_rgba(28,25,23,0.4)] ring-1 ring-[#6E5330]/40" />
        <svg viewBox="0 0 64 12" fill="none" className="h-3 w-16 overflow-visible">
          <path d="M32 0 L6 12 M32 0 L58 12" stroke="#8C7E6D" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[1.5px] border-[6px] border-[#82684E] bg-[#FBF9F5] p-2.5 shadow-[0_16px_28px_-12px_rgba(28,25,23,0.32),0_3px_6px_rgba(28,25,23,0.1)] ring-1 ring-[#3D2F21]/35">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/25 via-transparent to-[#1C1917]/[0.05]"
        />
        <div className="relative flex h-full w-full items-center justify-center border border-[#D4C9B8] bg-[#F3ECE0] p-1.5 shadow-[inset_0_2px_6px_rgba(28,25,23,0.16)]">
          <svg
            viewBox="0 0 96 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Subtle Warm Sky Tone */}
            <rect x="2" y="2" width="92" height="36" fill="#EADCC8" fillOpacity="0.35" />
            {/* Muted Sun Disc */}
            <circle cx="67" cy="18" r="5.5" fill="#B87D56" fillOpacity="0.48" />
            {/* Minimalist Ink Ridge Contours */}
            <path
              d="M2 42 C18 32, 34 36, 52 29 C68 23, 80 28, 94 33 L94 58 L2 58 Z"
              fill="#B9AC98"
              fillOpacity="0.32"
            />
            <path
              d="M2 42 C18 32, 34 36, 52 29 C68 23, 80 28, 94 33"
              stroke="#4D453C"
              strokeWidth="0.75"
              strokeOpacity="0.7"
            />
            <path
              d="M2 49 C24 44, 44 48, 66 43 C78 40, 86 43, 94 45"
              stroke="#4D453C"
              strokeWidth="0.65"
              strokeOpacity="0.5"
            />
            <text
              x="82"
              y="55"
              textAnchor="end"
              fill="#7A7065"
              fontSize="4.2"
              letterSpacing="1.4"
              fontFamily="Georgia, serif"
              fontStyle="italic"
            >
              pl. ii
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive brass hourglass — click to flip and let warm sand trickle.
 */
export function BrassHourglass({ className = '' }: { className?: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label="Flip brass hourglass"
      title="Click to turn hourglass"
      className={`group cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${className}`}
    >
      <motion.svg
        viewBox="0 0 64 98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        animate={{ rotate: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hgBrass" x1="10" y1="6" x2="54" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8F6E42" />
            <stop offset="35%" stopColor="#DEC08B" />
            <stop offset="72%" stopColor="#B69260" />
            <stop offset="100%" stopColor="#7C5D34" />
          </linearGradient>
          <linearGradient id="hgGlass" x1="20" y1="49" x2="44" y2="49" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#F5EFE6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#D7CCBC" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Contact Shadow */}
        <ellipse cx="32" cy="94" rx="20" ry="2.2" fill="#1C1917" fillOpacity="0.18" />

        {/* Turned Top & Bottom Brass Caps */}
        <rect x="10" y="6" width="44" height="6.5" rx="1.5" fill="url(#hgBrass)" />
        <line x1="12" y1="7.4" x2="52" y2="7.4" stroke="#FFF4DF" strokeOpacity="0.45" strokeWidth="0.8" />
        <rect x="10" y="85.5" width="44" height="6.5" rx="1.5" fill="url(#hgBrass)" />
        <line x1="12" y1="86.9" x2="52" y2="86.9" stroke="#FFF4DF" strokeOpacity="0.45" strokeWidth="0.8" />

        {/* Brass Pillars & Finials */}
        <path d="M15 12.5 L15 85.5 M49 12.5 L49 85.5" stroke="#9B7748" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M14.5 14 L14.5 84 M48.5 14 L48.5 84" stroke="#E5C896" strokeWidth="0.7" strokeOpacity="0.7" />

        {/* Blown Glass Bulbs */}
        <path
          d="M20 12.5 L44 12.5 C44 30, 35 42, 32 49 C35 56, 44 68, 44 85.5 L20 85.5 C20 68, 29 56, 32 49 C29 42, 20 30, 20 12.5 Z"
          fill="url(#hgGlass)"
          stroke="#9E9281"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Top Sand Cone */}
        <path
          d="M24 31 C28 29, 36 29, 40 31 C38 38, 34 44, 32 47 C30 44, 26 38, 24 31 Z"
          fill="#D9B482"
        />
        <path d="M27 32 C30 31, 34 31, 37 32" stroke="#EBD0A4" strokeWidth="0.8" />

        {/* Fine Sand Stream */}
        <path d="M32 49 L32 72" stroke="#D2A770" strokeWidth="1.2" strokeDasharray="1.8 1.8" />

        {/* Bottom Sand Dune */}
        <path d="M22 85 C24 75, 29 70, 32 70 C35 70, 40 75, 42 85 Z" fill="#C99D64" />
        <path d="M25 84 C27 77, 30 73, 32 72" stroke="#E5C596" strokeOpacity="0.55" strokeWidth="1" />

        {/* Curved Glass Specular Reflections */}
        <path d="M22.5 18 C23 28, 26 37, 29 44" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M29 55 C25 63, 23 72, 22.5 81" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
      </motion.svg>
    </button>
  );
}

/**
 * Vintage glass inkwell with dip pen and sealed cream envelope.
 */
export function InkwellAndPen({ className = '' }: { className?: string }) {
  return (
    <div
      className={`select-none ${className}`}
      title="Inkwell & nib pen"
    >
      <svg
        viewBox="0 0 92 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Dip Pen Resting Diagonally */}
        <path
          d="M35 46 L74 10"
          stroke="#5C3D2E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M35 46 L74 10"
          stroke="#1C1917"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
        <path
          d="M29 52 L35 46 L37 49 Z"
          fill="#B69362"
          stroke="#1C1917"
          strokeWidth="1"
        />
        {/* Inkwell Body */}
        <path
          d="M16 48 L44 48 L48 56 L48 79 C48 80.5, 46.8 81.5, 45.2 81.5 L14.8 81.5 C13.2 81.5, 12 80.5, 12 79 L12 56 Z"
          fill="#DDD4C6"
          fillOpacity="0.7"
          stroke="#1C1917"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Dark Sepia Ink Inside */}
        <path
          d="M14 60 L46 60 L46 78 C46 79, 45 79.5, 44 79.5 L16 79.5 C15 79.5, 14 79, 14 78 Z"
          fill="#2D2622"
          fillOpacity="0.88"
        />
        {/* Neck & Brass Collar */}
        <rect
          x="22"
          y="40"
          width="16"
          height="8"
          rx="1"
          fill="#B69362"
          stroke="#1C1917"
          strokeWidth="1.25"
        />
        {/* Small Wax-Sealed Letter Beside Inkwell */}
        <rect
          x="50"
          y="63"
          width="36"
          height="19"
          rx="1.5"
          fill="#FBF9F5"
          stroke="#1C1917"
          strokeWidth="1.2"
        />
        <path
          d="M50 63 L68 74 L86 63"
          stroke="#1C1917"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle
          cx="68"
          cy="73"
          r="3.2"
          fill="#8C4A27"
          stroke="#1C1917"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

/**
 * Beeswax pillar candle in a brass saucer — click to light or snuff the flame.
 */
export function CandleHolder({ className = '' }: { className?: string }) {
  const [lit, setLit] = useState(true);

  return (
    <button
      type="button"
      onClick={() => setLit((v) => !v)}
      aria-label={lit ? 'Snuff candle flame' : 'Light candle'}
      title={lit ? 'Click to snuff candle' : 'Click to light candle'}
      className={`group relative cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${className}`}
    >
      {lit && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-[#F5C57A]/40 blur-lg"
        />
      )}
      <svg
        viewBox="0 0 64 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        {/* Gentle Flickering Flame */}
        {lit && (
          <motion.path
            d="M32 6 C26 16, 26 24, 32 27 C38 24, 38 16, 32 6 Z"
            fill="#EAA444"
            stroke="#8C4A27"
            strokeWidth="1"
            animate={{ scaleY: [1, 1.09, 0.95, 1], rotate: [-2, 2, -1, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '32px 26px' }}
          />
        )}
        {/* Wick */}
        <path d="M32 26 L32 32" stroke="#1C1917" strokeWidth="1.4" strokeLinecap="round" />
        {/* Beeswax Pillar */}
        <rect
          x="21"
          y="32"
          width="22"
          height="43"
          rx="2"
          fill="#F4E7CF"
          stroke="#1C1917"
          strokeWidth="1.3"
        />
        <path
          d="M26 32 C26 39, 29 41, 29 46"
          stroke="#E4D2B2"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Brass Saucer & Handle */}
        <path
          d="M49 69 C56 69, 57 76, 51 77"
          stroke="#1C1917"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M11 75 L53 75 L49 82 C48.5 83, 47 83.5, 45 83.5 L19 83.5 C17 83.5, 15.5 83, 15 82 Z"
          fill="#B69362"
          stroke="#1C1917"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/**
 * Tactile stack of worn linen notebooks with lacquered fountain pen and silk ribbon bookmark.
 */
export function WriterNotebooks({ className = '' }: { className?: string }) {
  return (
    <div
      className={`select-none ${className}`}
      title="Field notebooks & fountain pen"
    >
      <svg
        viewBox="0 0 144 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="penBarrel" x1="28" y1="13" x2="28" y2="18.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D4B3A" />
            <stop offset="45%" stopColor="#3D261C" />
            <stop offset="100%" stopColor="#23150F" />
          </linearGradient>
        </defs>

        {/* Soft Shelf Contact Shadow */}
        <ellipse cx="72" cy="65.5" rx="64" ry="2.2" fill="#1C1917" fillOpacity="0.18" />

        {/* Lacquered Fountain Pen with Brass Clip & Nib Resting on Top */}
        <rect x="28" y="13.5" width="76" height="5" rx="2" fill="url(#penBarrel)" />
        <line x1="34" y1="14.7" x2="98" y2="14.7" stroke="#A6826E" strokeOpacity="0.45" strokeWidth="0.8" />
        {/* Brass Cap Band & Clip */}
        <rect x="64" y="13.3" width="3" height="5.4" fill="#CFAF7A" />
        <path d="M35 13.5 L56 13.5 C57.5 13.5, 58 14.5, 56 14.8" stroke="#CFAF7A" strokeWidth="1.1" strokeLinecap="round" />
        {/* Gold Fountain Nib */}
        <path d="M104 14 L118 16 L104 18 Z" fill="#CFAF7A" />
        <line x1="108" y1="16" x2="117" y2="16" stroke="#5E4627" strokeWidth="0.6" />

        {/* Top Cloth Hardcover Notebook with Recessed Ivory Page Block */}
        <rect x="16" y="20" width="112" height="20.5" rx="2.5" fill="#F2EBE0" stroke="#BFB3A0" strokeWidth="0.9" />
        {/* Front & Back Cover Boards + Visible Paper Striations */}
        <rect x="16" y="20" width="112" height="3.2" rx="1" fill="#DDD2C1" />
        <rect x="16" y="37.3" width="112" height="3.2" rx="1" fill="#D5C9B6" />
        <line x1="20" y1="26.5" x2="124" y2="26.5" stroke="#E0D5C5" strokeWidth="0.7" />
        <line x1="20" y1="30.2" x2="124" y2="30.2" stroke="#E0D5C5" strokeWidth="0.7" />
        <line x1="20" y1="33.8" x2="124" y2="33.8" stroke="#E0D5C5" strokeWidth="0.7" />
        {/* Terracotta Elastic Closure Strap */}
        <rect x="103" y="20" width="4.5" height="20.5" fill="#8C4A27" fillOpacity="0.88" />
        {/* Rounded Cloth Spine Curve */}
        <rect x="14" y="20" width="6" height="20.5" rx="2" fill="#CFC3B0" />

        {/* Bottom Heavy Linen Archival Folio */}
        <rect x="8" y="40.5" width="128" height="24" rx="2.5" fill="#E6DDD0" stroke="#B5A793" strokeWidth="1" />
        <rect x="8" y="40.5" width="128" height="3.8" rx="1" fill="#D8CCB9" />
        <rect x="8" y="60.5" width="128" height="4" rx="1" fill="#C9BCAA" />
        {/* Inner Deckle Page Striations */}
        <line x1="14" y1="48" x2="132" y2="48" stroke="#CFC4B2" strokeWidth="0.75" />
        <line x1="14" y1="52" x2="132" y2="52" stroke="#CFC4B2" strokeWidth="0.75" />
        <line x1="14" y1="56" x2="132" y2="56" stroke="#CFC4B2" strokeWidth="0.75" />
        {/* Spine Label Plate */}
        <rect x="82" y="46.5" width="44" height="11" rx="1" fill="#FBF9F5" stroke="#C5B9A5" strokeWidth="0.8" />
        <text
          x="104"
          y="54.2"
          textAnchor="middle"
          fill="#575049"
          fontSize="6.5"
          letterSpacing="1.6"
          fontFamily="Georgia, serif"
        >
          DRAFTS
        </text>
        {/* Textured Silk Ribbon Bookmark Draping Over Front Edge */}
        <path d="M40 60 L40 67.5 L43.5 65.2 L47 67.5 L47 60 Z" fill="#8C4A27" />
      </svg>
    </div>
  );
}

/**
 * Architectural brushed-brass arch bookend with beveled highlight and base shadow.
 */
export function BrassBookend({ className = '' }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 38 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="archBrassGrad" x1="10" y1="20" x2="30" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DFC08D" />
            <stop offset="45%" stopColor="#B89360" />
            <stop offset="100%" stopColor="#85653B" />
          </linearGradient>
        </defs>
        <ellipse cx="20" cy="109" rx="15" ry="2" fill="#1C1917" fillOpacity="0.2" />
        <path
          d="M6 108 L34 108 L34 102 L12 102 L12 22 C12 12, 26 12, 26 22 L26 102"
          stroke="#7A5D35"
          strokeOpacity="0.45"
          strokeWidth="1"
          fill="url(#archBrassGrad)"
          strokeLinejoin="round"
        />
        {/* Specular Arch Highlight */}
        <path
          d="M14 98 L14 22 C14 15, 22 15, 24 20"
          stroke="#FFF4DF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect x="6" y="102" width="28" height="6" rx="1" fill="#9E7B4F" />
        <line x1="7" y1="103" x2="33" y2="103" stroke="#E5C99A" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

/**
 * Bushy fern in a wide glazed ceramic bowl.
 */
export function CeramicPlanterFern({ className = '' }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} title="Potted fern">
      <svg
        viewBox="0 0 116 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Fern Fronds */}
        <path
          d="M56 62 C44 44, 28 30, 14 26"
          stroke="#4F5D4A"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M58 62 C52 38, 48 20, 46 8"
          stroke="#4F5D4A"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M60 62 C68 38, 74 22, 82 12"
          stroke="#4F5D4A"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M62 62 C78 46, 94 36, 104 34"
          stroke="#4F5D4A"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Fern Leaves */}
        <ellipse cx="26" cy="33" rx="6" ry="3.2" transform="rotate(-24 26 33)" fill="#7D9175" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="38" cy="43" rx="6.5" ry="3.5" transform="rotate(-18 38 43)" fill="#6C8164" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="48" cy="24" rx="6.5" ry="3.5" transform="rotate(20 48 24)" fill="#8A9E81" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="52" cy="40" rx="6.8" ry="3.6" transform="rotate(-25 52 40)" fill="#7D9175" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="72" cy="26" rx="6.5" ry="3.4" transform="rotate(-20 72 26)" fill="#6C8164" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="69" cy="42" rx="6.8" ry="3.5" transform="rotate(25 69 42)" fill="#8A9E81" stroke="#1C1917" strokeWidth="1" />
        <ellipse cx="90" cy="39" rx="6.5" ry="3.3" transform="rotate(14 90 39)" fill="#7D9175" stroke="#1C1917" strokeWidth="1" />
        {/* Wide Cream Ceramic Bowl */}
        <path
          d="M24 62 L92 62 C90 82, 79 96, 68 96 L48 96 C37 96, 26 82, 24 62 Z"
          fill="#EAE1D2"
          stroke="#1C1917"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M32 76 Q58 80 84 76"
          stroke="#C7BCAE"
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}

/**
 * Wall-mounted hanging planter with cascading trailing vines suspended between the shelves.
 */
export function WallHangingPlant({ className = '' }: { className?: string }) {
  const [burst, setBurst] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => {
        setBurst(true);
        window.setTimeout(() => setBurst(false), 1100);
      }}
      aria-label="Hanging wall plant"
      title="Wall hanging vine"
      animate={
        reducedMotion
          ? undefined
          : burst
            ? { rotate: [0, 3.5, -2.8, 1.5, 0] }
            : { rotate: [-1.4, 1.6, -1.4] }
      }
      transition={
        burst
          ? { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
          : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
      }
      style={{ transformOrigin: 'top center' }}
      className={`group cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${className}`}
    >
      <svg
        viewBox="0 0 120 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_10px_14px_rgba(28,25,23,0.13)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hangingPotGrad" x1="34" y1="65" x2="86" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CE8461" />
            <stop offset="45%" stopColor="#B86B4A" />
            <stop offset="100%" stopColor="#944F32" />
          </linearGradient>
        </defs>

        {/* Brass Wall Peg & Mounting Ring */}
        <circle cx="60" cy="8" r="4.2" fill="#CFAF7A" stroke="#7A5D35" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="60" cy="8" r="1.4" fill="#5E4627" />

        {/* Braided Linen Hanging Cords & Knot Loops */}
        <path d="M60 12 L34 62 M60 12 L60 60 M60 12 L86 62" stroke="#968772" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="35" cy="58" r="1.6" fill="#7D6F5B" />
        <circle cx="60" cy="57" r="1.6" fill="#7D6F5B" />
        <circle cx="85" cy="58" r="1.6" fill="#7D6F5B" />

        {/* Upper Leaves Crown with Midrib Veins */}
        <path d="M52 60 C46 46, 36 44, 34 52 C32 58, 43 62, 52 60 Z" fill="#4E6D37" />
        <path d="M68 60 C74 44, 86 43, 88 51 C90 58, 78 62, 68 60 Z" fill="#5D7D46" />
        <path d="M60 58 C57 42, 62 36, 66 44 C69 50, 65 57, 60 58 Z" fill="#6D8E53" />
        <ellipse cx="60" cy="59" rx="22" ry="2.6" fill="#3D2E22" />

        {/* 3D Shaded Hanging Terracotta Bowl */}
        <path
          d="M34 65 L86 65 L80 94 C78 100, 71 104, 60 104 C49 104, 42 100, 40 94 Z"
          fill="url(#hangingPotGrad)"
        />
        <path d="M34.5 65 L85.5 65 L84.5 68 L35.5 68 Z" fill="#4D2616" fillOpacity="0.2" />
        <path d="M41 70 L45 94" stroke="#FBF9F5" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="31" y="58" width="58" height="7" rx="2" fill="#C67E5C" />
        <line x1="33" y1="59.4" x2="87" y2="59.4" stroke="#FBF9F5" strokeOpacity="0.28" strokeWidth="0.9" />

        {/* Left Vine Strand — Continuous Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.8, 2.5, -2.8] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '40px 65px' }}
        >
          <path d="M40 65 C31 86, 26 114, 32 144 C34 154, 30 162, 27 168" stroke="#456133" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M34 86 C23 84, 19 94, 27 100 C33 103, 38 94, 34 86 Z" fill="#5D7D46" />
          <path d="M33 88 L26 95" stroke="#85A66A" strokeOpacity="0.45" strokeWidth="0.7" strokeLinecap="round" />
          <path d="M30 116 C40 115, 43 124, 35 129 C30 132, 26 124, 30 116 Z" fill="#6D8E53" />
          <path d="M31 118 L36 124" stroke="#8FAD74" strokeOpacity="0.45" strokeWidth="0.7" strokeLinecap="round" />
          <path d="M31 148 C21 148, 19 156, 26 161 C31 163, 35 156, 31 148 Z" fill="#4E6D37" />
        </motion.g>

        {/* Center Vine Strand — Continuous Staggered Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [2.4, -2.6, 2.4] }}
          transition={{ duration: 5.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '58px 65px' }}
        >
          <path d="M58 65 C55 92, 58 118, 52 148 C49 158, 53 166, 56 172" stroke="#456133" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M56 106 C46 106, 44 115, 51 120 C56 123, 60 114, 56 106 Z" fill="#6D8E53" />
          <path d="M55 108 L50 115" stroke="#8FAD74" strokeOpacity="0.45" strokeWidth="0.7" strokeLinecap="round" />
          <path d="M55 134 C65 133, 68 142, 60 147 C55 150, 51 142, 55 134 Z" fill="#5D7D46" />
          <path d="M54 162 C47 163, 46 170, 52 173 C57 174, 59 167, 54 162 Z" fill="#4E6D37" />
        </motion.g>

        {/* Right Vine Strand — Continuous Staggered Sway */}
        <motion.g
          animate={reducedMotion ? undefined : { rotate: [-2.2, 2.8, -2.2] }}
          transition={{ duration: 4.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '80px 65px' }}
        >
          <path d="M80 65 C89 88, 94 114, 86 142 C82 152, 86 160, 89 166" stroke="#456133" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M84 86 C95 85, 98 94, 90 100 C85 103, 80 94, 84 86 Z" fill="#6D8E53" />
          <path d="M85 88 L91 94" stroke="#8FAD74" strokeOpacity="0.45" strokeWidth="0.7" strokeLinecap="round" />
          <path d="M88 118 C78 117, 75 126, 83 131 C88 134, 92 126, 88 118 Z" fill="#5D7D46" />
          <path d="M86 148 C95 148, 97 156, 90 160 C85 162, 82 155, 86 148 Z" fill="#4E6D37" />
        </motion.g>
      </svg>
    </motion.button>
  );
}

