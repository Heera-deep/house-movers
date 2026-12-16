import { Box, IconButton, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { FestiveOfferIcon } from './FestiveOfferIcon';

interface AnnouncementBannerProps {
  visible: boolean;
  onClose: () => void;
}

export function AnnouncementBanner({ visible, onClose }: AnnouncementBannerProps) {
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="promo-banner"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24, height: 0, overflow: 'hidden' }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          style={{
            background: 'linear-gradient(90deg, #062C17 0%, #0B4B27 45%, #125E32 70%, #062C17 100%)',
            borderTop: '2px solid rgba(253, 224, 71, 0.45)',
            borderBottom: '1px solid rgba(0, 224, 90, 0.35)',
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden',
            zIndex: 60,
          }}
        >
          {/* Subtle animated festive light sheen */}
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '32%',
              background:
                'linear-gradient(105deg, transparent 0%, rgba(253, 224, 71, 0.14) 50%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />

          <Box
            className="container-shell"
            sx={{
              position: 'relative',
              zIndex: 1,
              minHeight: 46,
              py: 0.75,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: { xs: 1, sm: 2 },
              pr: { xs: 6, sm: 7 },
              flexWrap: 'wrap',
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.9,
                flexWrap: 'nowrap',
                justifyContent: 'center',
              }}
            >
              <FestiveOfferIcon size={21} />
              <Typography
                component="span"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: { xs: '0.76rem', sm: '0.875rem' },
                  letterSpacing: '0.01em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.65,
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                }}
              >
                <span>Christmas &amp; New Year Special:</span>
                <Box
                  component="span"
                  sx={{
                    px: 1,
                    py: 0.15,
                    borderRadius: '999px',
                    backgroundColor: 'rgba(253, 224, 71, 0.18)',
                    border: '1px solid rgba(253, 224, 71, 0.6)',
                    color: '#FDE047',
                    fontWeight: 800,
                    fontSize: { xs: '0.74rem', sm: '0.84rem' },
                    whiteSpace: 'nowrap',
                    boxShadow: '0 0 14px rgba(253, 224, 71, 0.22)',
                  }}
                >
                  10% OFF
                </Box>
              </Typography>
            </Box>

            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                component="a"
                href={BUSINESS.phoneHref}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  px: 1.25,
                  py: 0.4,
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.28)',
                  minHeight: 30,
                  transition: 'border-color 0.2s, color 0.2s',
                  '&:hover': {
                    borderColor: '#00E05A',
                    color: '#00E05A',
                  },
                }}
              >
                <Phone size={13} aria-hidden="true" />
                Call Now
              </Box>

              <Box
                component="a"
                href="#contact"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.8125rem',
                  fontWeight: 800,
                  color: '#062C17',
                  backgroundColor: '#00E05A',
                  px: 1.5,
                  py: 0.4,
                  borderRadius: '999px',
                  minHeight: 30,
                  transition: 'transform 0.2s, background-color 0.2s',
                  '&:hover': {
                    backgroundColor: '#29ED78',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                {BUSINESS.announcement.ctaLabel}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Box>
            </Box>

            <IconButton
              aria-label="Dismiss festive offer banner"
              onClick={onClose}
              size="small"
              sx={{
                position: 'absolute',
                right: { xs: 6, sm: 14 },
                top: '50%',
                transform: 'translateY(-50%)',
                width: 40,
                height: 40,
                color: 'rgba(255,255,255,0.8)',
                '&:hover': {
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                },
              }}
            >
              <X size={18} />
            </IconButton>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
