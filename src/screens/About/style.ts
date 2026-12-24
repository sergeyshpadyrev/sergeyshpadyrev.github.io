const useStyle = () => ({
  main: 'relative min-h-screen overflow-hidden bg-[#f6f1e8] text-[#1f1a12]',
  glowLeft:
    'pointer-events-none absolute -left-24 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[#f2c07d]/50 blur-[120px] float-slow',
  glowRight:
    'pointer-events-none absolute right-[-12rem] top-32 h-[30rem] w-[30rem] rounded-full bg-[#c9d9c1]/60 blur-[140px]',
  glowBottom:
    'pointer-events-none absolute bottom-[-12rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#e4c9b0]/70 blur-[140px]',
  container: 'relative mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-24 pt-16',
  header: 'space-y-4',
  pageTitle: 'font-display text-4xl text-[#1f1a12] sm:text-5xl',
  card: 'grid gap-12 rounded-[36px] border border-white/60 bg-white/40 p-8 shadow-[0_28px_90px_rgba(31,26,18,0.12)] md:grid-cols-[300px_minmax(0,1fr)] md:items-start md:p-12',
  avatarWrapper: 'relative mx-auto w-64 sm:w-72 md:mx-0',
  avatarBg:
    'absolute -inset-5 rounded-[36px] border border-white/70 bg-white/40 shadow-[0_34px_90px_rgba(31,26,18,0.12)]',
  avatar: 'relative aspect-[3/4] h-auto w-full rounded-[32px] object-cover shadow-lg',
  content: 'space-y-6',
  nameBlock: 'space-y-2',
  name: 'font-display text-3xl leading-tight text-[#1f1a12] sm:text-4xl',
  role: 'text-lg text-[#3f3529] sm:text-xl',
  biography: 'space-y-4',
  paragraph: 'text-base leading-relaxed text-[#4c4134] sm:text-lg',
});

export default useStyle;
