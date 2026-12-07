const useStyle = () => ({
  section:
    'flex flex-col items-start justify-between gap-8 rounded-[36px] border border-white/60 bg-white/40 p-8 shadow-[0_28px_90px_rgba(31,26,18,0.12)] md:flex-row md:items-center md:p-12',
  content: 'space-y-3',
  title: 'font-display text-3xl text-[#1f1a12] sm:text-4xl',
  description: 'max-w-2xl text-base leading-relaxed text-[#4c4134] sm:text-lg',
  button:
    'inline-flex shrink-0 self-center items-center justify-center rounded-full border border-[#1f1a12] bg-[#1f1a12] px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#f6f1e8] shadow-[0_16px_30px_rgba(31,26,18,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2c251b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1a12] md:self-auto',
});

export default useStyle;
