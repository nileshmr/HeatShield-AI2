import { motion } from 'framer-motion';

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  headerRight?: React.ReactNode;
  delay?: number;
  noPadding?: boolean;
  accentColor?: string;
}

export default function SectionCard({
  title, subtitle, children, className = '',
  headerRight, delay = 0, noPadding = false, accentColor,
}: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={`section-card border border-white/[0.07] ${className}`}
    >
      {/* Top accent gradient */}
      <div
        className="h-px w-full"
        style={{
          background: accentColor
            ? `linear-gradient(90deg, transparent, ${accentColor}60, transparent)`
            : 'linear-gradient(90deg, transparent, rgba(16,185,129,0.3), rgba(59,130,246,0.2), transparent)',
        }}
      />

      {(title || headerRight) && (
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4">
          <div>
            {title && (
              <h3 className="font-display font-semibold text-white text-[15px] tracking-tight">{title}</h3>
            )}
            {subtitle && (
              <p className="text-[11px] text-slate-500 mt-0.5 font-medium">{subtitle}</p>
            )}
          </div>
          {headerRight}
        </div>
      )}

      <div className={noPadding ? '' : 'px-6 pb-6'}>
        {children}
      </div>
    </motion.div>
  );
}
