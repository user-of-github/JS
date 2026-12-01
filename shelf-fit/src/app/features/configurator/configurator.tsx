import React, { useState } from 'react';
import { ConfiguratorStore } from './store.ts';
import { Canvas } from './components/canvas.tsx';
import { DeskSizeControls } from './components/desk-size-controls.tsx';
import { Inspector } from './components/inspector.tsx';

export const Configurator: React.FC = () => {
  const [store] = useState(() => new ConfiguratorStore());

  return (
    <div className='flex w-full'>
      <Canvas store={store} />
      <div>
        <Inspector store={store} />
        <DeskSizeControls store={store} />
      </div>
    </div>
  );
};
