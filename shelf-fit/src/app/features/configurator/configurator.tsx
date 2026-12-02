import React, { useState } from 'react';
import { ConfiguratorStore } from './store.ts';
import { Canvas } from './components/canvas.tsx';
import { DeskSizeControls } from './components/desk-size-controls.tsx';
import { Inspector } from './components/inspector.tsx';
import { AddItemDialog } from './components/add-item.modal';

export const Configurator: React.FC = () => {
  const [store] = useState(() => new ConfiguratorStore());

  return (
    <div className='flex w-full'>
      <Canvas store={store} />
      <div className="flex p-4 flex-row gap-x-4 my-auto h-fit">
        <DeskSizeControls store={store} />
        <Inspector store={store} />
        <AddItemDialog store={store} />
      </div>
    </div>
  );
};
