/** Foto kandang dengan lapisan hijau pudar untuk kotak ajakan. Induknya perlu `relative isolate overflow-hidden`. */
export function CtaBackdrop() {
  return (
    <>
      <img
        src={`${import.meta.env.BASE_URL}images/cta-kandang.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_55%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#12281D]/90 via-[#12281D]/70 to-[#12281D]/40"
      />
    </>
  );
}
