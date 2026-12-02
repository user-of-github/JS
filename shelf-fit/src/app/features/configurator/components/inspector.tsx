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

  const move = (direction: Direction) => {
    if (!item) {
      return;
    }

    store.moveItemBy(item.id, direction, 5);
  };

  return (
    <aside>
      <h2>{item.nameKey}</h2>
      <p>
        x: {item.x} <LocaleMessage path="common.dimensions.sm"/>, y: {item.y} <LocaleMessage path="common.dimensions.sm"/>
      </p>

      <DirectionPad onDirectionChange={move}/>
    </aside>
  );
});
