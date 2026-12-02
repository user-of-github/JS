import React from 'react';
import { observer } from 'mobx-react-lite';
import { DeskSize } from '../constants/desk-size.constant.ts';
import type { ConfiguratorStore } from '../store.ts';

interface CanvasProps {
  store: ConfiguratorStore;
}

export const Canvas: React.FC<CanvasProps> = observer(({ store }: CanvasProps) => {
  const { deskWidth, deskDepth } = store;

  return (
    <svg
      viewBox={`0 0 ${DeskSize.DESK_WIDTH} ${DeskSize.DESK_DEPTH}`}
      style={{ display: 'block', width: '100%', maxWidth: 720 }}
      aria-label='table, top view'
    >
      <rect
        width={deskWidth}
        height={deskDepth}
        fill='#e7d4b8'
        onClick={() => store.selectItem(null)}
      />

      {store.items.map((item) => (
        <g
          key={item.id}
          transform={`translate(${item.x}, ${item.y})`}
          onClick={() => store.selectItem(item.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            width={item.width}
            height={item.depth}
            rx={2}
            fill={store.selectedId === item.id ? '#2563eb' : '#475569'}
          />
          <text
            x={item.width / 2}
            y={item.depth / 2}
            textAnchor='middle'
            dominantBaseline='middle'
            fontSize={3.5}
            fill='white'
          >
            {item.nameKey}
          </text>
        </g>
      ))}
    </svg>
  );
});
