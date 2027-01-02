import { motion } from 'framer-motion';
import { brandAssets } from '../config/site';
import { FARM_EASE } from './MotionPrimitives';

/** Foto kandang samar di balik latar hijau judul halaman, sama dengan halaman Tentang Kami. */
export function HeroBackdrop() {
  return (
    <motion.img
      src={brandAssets.heroFarm}
      alt=""
      referrerPolicy="no-referrer"
      initial={{ scale: 1.06, opacity: 0.2 }}
      animate={{ scale: 1, opacity: 0.28 }}
      transition={{ duration: 0.9, ease: FARM_EASE }}
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
  );
}
