import { motion } from 'framer-motion';
import { useId } from 'react';

interface FestiveOfferIconProps {
  size?: number;
}

/**
 * Animated vector gift-box illustration with ribbon, bow, playful wobble burst,
 * and dual twinkling sparkles for Christmas & New Year promotional highlights.
 */
export function FestiveOfferIcon({ size = 24 }: FestiveOfferIconProps) {
  const uid = useId().replace(/:/g, '');
  const bodyGradId = `giftBody-${uid}`;
  const lidGradId = `giftLid-${uid}`;
  const ribbonGradId = `giftRibbon-${uid}`;

  return (
    <motion.span
      aria-hidden="true"
      animate={{
        rotate: [0, -12, 12, -10, 9, -4, 0, 0],
        y: [0, -3.5, -1, -3, -1, 0, 0, 0],
        scale: [1, 1.15, 1.06, 1.15, 1.05, 1, 1, 1],
      }}
      transition={{
        duration: 2.6,
        repeat: Infinity,
        times: [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 1],
        ease: 'easeInOut',
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: size,
        height: size,
        transformOrigin: 'center bottom',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={bodyGradId} x1="5" y1="13" x2="27" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id={lidGradId} x1="4" y1="9" x2="28" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F87171" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id={ribbonGradId} x1="12" y1="3" x2="20" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Box base */}
        <rect x="5" y="13.5" width="22" height="15" rx="3" fill={`url(#${bodyGradId})`} />
        {/* Lid shadow */}
        <rect x="5" y="13.5" width="22" height="2.4" fill="rgba(0,0,0,0.2)" />
        {/* Box lid */}
        <rect x="3.5" y="9.5" width="25" height="5" rx="2" fill={`url(#${lidGradId})`} />
        {/* Glossy lid highlight */}
        <line
          x1="6"
          y1="11"
          x2="25"
          y2="11"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Vertical gold ribbon */}
        <rect x="13.5" y="9.5" width="5" height="19" rx="0.8" fill={`url(#${ribbonGradId})`} />
        {/* Horizontal subtle ribbon band */}
        <rect x="5" y="19.5" width="22" height="3.2" fill={`url(#${ribbonGradId})`} opacity="0.94" />

        {/* Left & right satin bow loops */}
        <path
          d="M16 9.5C13.8 5.2 9.2 4.2 8.2 6.8C7.4 9 11.4 10.2 16 9.5Z"
          fill={`url(#${ribbonGradId})`}
        />
        <path
          d="M16 9.5C18.2 5.2 22.8 4.2 23.8 6.8C24.6 9 20.6 10.2 16 9.5Z"
          fill={`url(#${ribbonGradId})`}
        />
        <circle cx="16" cy="9.2" r="2.1" fill="#FEF08A" stroke="#B45309" strokeWidth="0.8" />

        {/* Top-right sparkle */}
        <motion.path
          d="M27.2 2.2L27.9 4.2L29.9 4.9L27.9 5.6L27.2 7.6L26.5 5.6L24.5 4.9L26.5 4.2L27.2 2.2Z"
          fill="#FEF08A"
          animate={{ scale: [0.65, 1.25, 0.65], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '27.2px 4.9px' }}
        />

        {/* Top-left sparkle */}
        <motion.path
          d="M4.8 3.5L5.3 4.9L6.7 5.4L5.3 5.9L4.8 7.3L4.3 5.9L2.9 5.4L4.3 4.9L4.8 3.5Z"
          fill="#8CFFBA"
          animate={{ scale: [1.15, 0.6, 1.15], opacity: [0.95, 0.4, 0.95] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '4.8px 5.4px' }}
        />
      </svg>
    </motion.span>
  );
}
