import React from 'react';
import { useTranslation } from 'react-i18next';

export type Direction = 'up' | 'left' | 'down' | 'right';

const buttons = Object.freeze([
  { direction: 'up', arrow: '↑', labelPath: 'further', position: 'col-start-2 row-start-1' },
  { direction: 'left', arrow: '←', labelPath: 'left', position: 'col-start-1 row-start-2' },
  { direction: 'down', arrow: '↓', labelPath: 'closer', position: 'col-start-2 row-start-3' },
  { direction: 'right', arrow: '→', labelPath: 'right', position: 'col-start-3 row-start-2' },
] as const);

interface DirectionPadProps {
  onDirectionChange: (direction: Direction) => void;
}

export const DirectionPad: React.FC<DirectionPadProps> = props => {
  const { t } = useTranslation();

  return (
    <div
      role="group"
      className="grid aspect-square w-[84px] grid-cols-3 grid-rows-3 gap-0.5
                 rounded-full border border-slate-700 bg-slate-900 p-1.5 shadow-lg"
    >
      {buttons.map(({ direction, arrow, labelPath, position }) => (
        <button
          key={direction}
          type="button"
          aria-label={t(`common.direction.${labelPath}`)}
          title={t(`common.direction.${labelPath}`)}
          onClick={() => props.onDirectionChange(direction)}
          className={`${position} grid cursor-pointer place-items-center rounded-full
                      bg-slate-700 text-sm leading-none text-white transition
                      hover:bg-slate-600 active:scale-95 active:bg-slate-500
                      focus-visible:outline-2 focus-visible:outline-offset-2
                      focus-visible:outline-sky-300`}
        >
          <span aria-hidden="true">{arrow}</span>
        </button>
      ))}
    </div>
  );
}
