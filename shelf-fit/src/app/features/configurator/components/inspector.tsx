import { observer } from 'mobx-react-lite';
import type { ConfiguratorStore } from '../store.ts';
import { LocaleMessage } from '../../../../shared/components/locale-message';
import { type Direction, DirectionPad } from './direction-pad';

interface InspectorProps {
  store: ConfiguratorStore;
}

export const Inspector = observer(({ store }: InspectorProps) => {
  const item = store.selectedItem;

  if (!item) {
    return (
      <span>
        <LocaleMessage path="pages.configurator.selectItem"/>
      </span>
    );
  }

  const maxX = store.deskWidth - item.width;
  const maxY = store.deskDepth - item.depth;

  const move = (direction: Direction) => {
    if (!item) {
      return;
    }

    switch (direction) {
      case 'right':
        store.moveItem(item.id, Math.min(item.x + 5, maxX), item.y);
        break;
      case 'left':
        store.moveItem(item.id, Math.max(item.x - 5, 0), item.y);
        break;
      case 'up':
        store.moveItem(item.id, item.x, Math.max(item.y - 5, 0));
        break;
      case 'down':
        store.moveItem(item.id, item.x, Math.min(item.y + 5, maxY));
        break;
    }
  };



  return (
    <aside>
      <h2>{item.name}</h2>
      <p>
        x: {item.x} <LocaleMessage path="common.dimensions.sm"/>, y: {item.y} <LocaleMessage path="common.dimensions.sm"/>
      </p>

      <DirectionPad onDirectionChange={move}/>
    </aside>
  );
});
