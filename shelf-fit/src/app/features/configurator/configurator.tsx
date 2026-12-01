import React, { useState } from 'react';
import { ConfiguratorStore } from './store.ts';
import { Canvas } from './components/canvas.tsx';
import { Inspector } from './components/inspector.tsx';

export const Configurator: React.FC = () => {
  const [store] = useState(() => new ConfiguratorStore());

  return (
    <div className='flex w-full'>
      <Canvas store={store} />
      <Inspector store={store} />
    </div>
  );
};
