const useStyle = () => ({
  section:
    'space-y-8 rounded-[36px] border border-white/60 bg-white/40 p-8 shadow-[0_28px_90px_rgba(31,26,18,0.12)] md:p-12',
  title: 'font-display text-3xl text-[#1f1a12] sm:text-4xl',
  grid: 'grid gap-5 sm:grid-cols-2 lg:gap-7',
  card:
    'group flex min-h-44 items-end justify-between gap-6 rounded-[24px] border border-white/70 bg-white/55 p-6 shadow-[0_18px_40px_rgba(31,26,18,0.1)] transition duration-300 hover:-translate-y-1 hover:border-[#1f1a12]/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704b31] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f1e8] motion-reduce:transform-none motion-reduce:transition-none',
  cardContent: 'space-y-2',
  cardTitle: 'font-display text-2xl leading-tight text-[#1f1a12] sm:text-3xl',
  cardDescription: 'text-sm leading-6 text-[#625749] sm:text-base',
  arrow:
    'text-2xl text-[#704b31] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none',
});

export default useStyle;
