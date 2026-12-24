/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { Children, isValidElement, type HTMLAttributes, type ReactElement } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import MermaidDiagram from './MermaidDiagram';
import type useLogic from './logic';
import type { Props } from './types';

type CodeElementProps = {
  children?: React.ReactNode;
  className?: string;
};

const resolveFamilyHref = (href?: string) =>
  href?.startsWith('family/') ? `/${href}` : href;

const isImageHref = (href?: string) =>
  Boolean(href && /\.(?:avif|gif|jpe?g|png|webp)(?:[?#]|$)/i.test(href));

const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="font-display pt-4 text-2xl text-[#1f1a12] sm:text-3xl">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="pt-2 text-xl font-semibold text-[#1f1a12]">{children}</h3>
  ),
  h4: ({ children }) => <h4 className="font-semibold text-[#1f1a12]">{children}</h4>,
  p: ({ children }) => (
    <p className="text-base leading-relaxed text-[#4c4134] sm:text-lg">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-2 pl-6 text-base text-[#4c4134] sm:text-lg">{children}</ul>
  ),
  li: ({ children }) => <li className="break-words">{children}</li>,
  a: ({ children, href }) => {
    const resolvedHref = resolveFamilyHref(href);
    const external = resolvedHref?.startsWith('http');

    if (isImageHref(resolvedHref)) {
      return (
        <a
          href={resolvedHref}
          className="my-3 mr-3 inline-block overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-[0_16px_36px_rgba(31,26,18,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(31,26,18,0.18)]"
        >
          <img
            src={resolvedHref}
            alt={String(children)}
            loading="lazy"
            decoding="async"
            className="max-h-[36rem] w-auto max-w-full rounded-xl object-contain"
          />
        </a>
      );
    }

    return (
      <a
        href={resolvedHref}
        className="break-words text-[#1f1a12] underline decoration-[#d1bfa6] underline-offset-4 transition hover:text-[#2c251b]"
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {children}
      </a>
    );
  },
  pre: ({ children }: HTMLAttributes<HTMLPreElement>) => {
    const child = Children.only(children) as ReactElement<CodeElementProps>;

    if (isValidElement(child) && child.props.className === 'language-mermaid') {
      return <MermaidDiagram chart={String(child.props.children).trim()} />;
    }

    return <pre className="overflow-auto rounded-2xl bg-[#1f1a12] p-4 text-sm text-white">{children}</pre>;
  },
};

const useRender = (props: Props, logic: ReturnType<typeof useLogic>) => {
  void props;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f1e8] text-[#1f1a12]">
    <div className="pointer-events-none absolute -left-24 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[#f2c07d]/50 blur-[120px] float-slow" />
    <div className="pointer-events-none absolute right-[-12rem] top-32 h-[30rem] w-[30rem] rounded-full bg-[#c9d9c1]/60 blur-[140px]" />

    <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <Link href="/" className="nav-pill">
        ← На главную
      </Link>

      <header>
        <h1 className="font-display text-4xl sm:text-5xl">Семейное древо</h1>
      </header>

      <article className="space-y-6 rounded-[32px] border border-white/70 bg-white/60 p-5 shadow-[0_28px_70px_rgba(31,26,18,0.12)] sm:p-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {logic.content}
        </ReactMarkdown>
      </article>
    </div>
    </main>
  );
};

export default useRender;
