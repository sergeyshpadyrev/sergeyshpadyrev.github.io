const useStyle = () => ({
  section:
    'space-y-8 overflow-hidden rounded-[36px] border border-white/60 bg-white/40 p-5 shadow-[0_28px_90px_rgba(31,26,18,0.12)] sm:p-8 md:p-12',
  titleGroup: 'mx-auto max-w-2xl space-y-3 text-center',
  eyebrow: 'text-xs font-semibold uppercase tracking-[0.24em] text-[#8b6842] sm:text-sm',
  title: 'font-display text-3xl text-[#1f1a12] sm:text-4xl',
  intro: 'text-sm leading-relaxed text-[#4c4134] sm:text-lg',
  onion: 'mx-auto max-w-5xl',
  layer:
    'border border-white/70 px-3 pb-3 pt-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_18px_40px_rgba(31,26,18,0.07)] sm:px-5 sm:pb-5 sm:pt-6 md:px-7 md:pb-7',
  outerLayer: 'rounded-[56px] bg-[#d9b98c]/45',
  readerLayer: 'mt-5 rounded-[48px] bg-[#e5cba6]/60 sm:mt-6',
  supporterLayer: 'mt-5 rounded-[40px] bg-[#efddc4]/75 sm:mt-6',
  companionLayer: 'mt-5 rounded-[32px] bg-[#f8eee0]/90 sm:mt-6',
  layerContent: 'mt-5 sm:mt-6',
  layerHeader: 'text-center',
  layerTitle: 'font-display text-xl text-[#1f1a12] sm:text-2xl',
  layerDescription: 'mt-1 hidden text-sm text-[#665442] sm:block',
  links: 'mt-4 flex flex-wrap items-stretch justify-center gap-2 sm:gap-3',
  link:
    'group inline-flex min-w-[7rem] items-center justify-between gap-3 rounded-[18px] border border-white/80 bg-white/75 px-4 py-2.5 text-sm font-semibold text-[#1f1a12] shadow-[0_8px_20px_rgba(31,26,18,0.08)] transition hover:-translate-y-0.5 hover:border-[#1f1a12]/30 hover:bg-white hover:shadow-[0_12px_25px_rgba(31,26,18,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f1a12] sm:min-w-[8.5rem] sm:px-5 sm:py-3',
  arrow: 'text-base text-[#8b6842] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
  center:
    'mx-auto flex max-w-md items-center justify-center gap-4 rounded-full border border-white bg-white/85 p-3 pr-6 shadow-[0_14px_35px_rgba(31,26,18,0.12)] sm:gap-5 sm:p-4 sm:pr-8',
  avatar:
    'h-16 w-16 shrink-0 rounded-full border-2 border-white object-cover object-top shadow-md sm:h-20 sm:w-20',
  centerName: 'font-display text-lg text-[#1f1a12] sm:text-xl',
  centerCaption: 'mt-0.5 text-xs text-[#765f47] sm:text-sm',
});

export default useStyle;
