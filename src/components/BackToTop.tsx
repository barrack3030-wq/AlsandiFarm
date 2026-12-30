import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className="fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center border border-[#3B1B0D]/20 bg-[#FFFDF8] text-[#3B1B0D] shadow-md transition-colors hover:border-[#3B1B0D] hover:bg-[#F7E8C8] cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
