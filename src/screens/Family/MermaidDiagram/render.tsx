import type useLogic from './logic';
import type { Props } from './types';

const useRender = (props: Props, logic: ReturnType<typeof useLogic>) => {
  if (logic.error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
        <p className="font-semibold">Не удалось отобразить семейное древо.</p>
        <pre className="mt-4 overflow-auto text-xs">
          <code>{props.chart}</code>
        </pre>
      </div>
    );
  }

  if (!logic.svg) {
    return (
      <div className="flex min-h-48 items-center justify-center text-[#6f6253]" role="status">
        Строим семейное древо…
      </div>
    );
  }

  return (
    <div
      aria-label="Семейное древо"
      className="w-full overflow-auto rounded-2xl bg-white/70 p-4 [&_svg]:max-w-none"
      dangerouslySetInnerHTML={{ __html: logic.svg }}
      role="img"
    />
  );
};

export default useRender;
