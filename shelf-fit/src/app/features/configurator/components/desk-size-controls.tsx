import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import type { ConfiguratorStore } from '../store.ts';
import { LocaleMessage } from '../../../../shared/components/locale-message';

const RESIZE_STEP = 5;

interface DeskSizeControlsProps {
  store: ConfiguratorStore;
}

export const DeskSizeControls = observer(({ store }: DeskSizeControlsProps) => {
  const { deskWidth: width, deskDepth: depth } = store;
  const [error, setError] = useState<string | null>(null);

  const resize = (nextWidth: number, nextDepth: number) => {
    setError(store.resizeDesk(nextWidth, nextDepth));
  };

  const resizeButtonClass = `grid cursor-pointer place-items-center rounded-full
                              w-9 h-9 text-xl leading-none text-white transition
                              bg-slate-700 hover:bg-slate-600 active:scale-95 active:bg-slate-500
                              focus-visible:outline-2 focus-visible:outline-offset-2
                              focus-visible:outline-sky-300 disabled:opacity-40
                              disabled:cursor-not-allowed disabled:hover:bg-slate-700`;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-700 bg-slate-900 p-4! shadow-lg">
      <p className="text-white">
        <LocaleMessage path="pages.configurator.deskSize"/>: {width} × {depth} <LocaleMessage path="common.dimensions.sm"/>
      </p>

      <div className="flex items-center gap-2">
        <span className="w-20 text-sm text-slate-300">
          <LocaleMessage path="pages.configurator.width"/>
        </span>
        <button
          type="button"
          aria-label="width minus"
          className={resizeButtonClass}
          onClick={() => resize(width - RESIZE_STEP, depth)}
        >
          −
        </button>
        <button
          type="button"
          aria-label="width plus"
          className={resizeButtonClass}
          onClick={() => resize(width + RESIZE_STEP, depth)}
        >
          +
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="w-20 text-sm text-slate-300">
          <LocaleMessage path="pages.configurator.depth"/>
        </span>
        <button
          type="button"
          aria-label="depth minus"
          className={resizeButtonClass}
          onClick={() => resize(width, depth - RESIZE_STEP)}
        >
          −
        </button>
        <button
          type="button"
          aria-label="depth plus"
          className={resizeButtonClass}
          onClick={() => resize(width, depth + RESIZE_STEP)}
        >
          +
        </button>
      </div>

      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
    </div>
  );
});
