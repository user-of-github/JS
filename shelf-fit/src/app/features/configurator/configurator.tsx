import React, { useState } from 'react';
import { ConfiguratorStore } from './store.ts';
import { Canvas } from './components/canvas.tsx';

export const Configurator: React.FC = () => {
  const [store] = useState(() => new ConfiguratorStore());

  return (
    <div>
      <Canvas store={store} />
    </div>
  );
};
