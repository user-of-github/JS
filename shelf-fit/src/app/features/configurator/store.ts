import { action, computed, makeObservable, observable } from 'mobx';
import type { DeskItem } from './types/DeskItem.type.ts';

const initialState: readonly DeskItem[] = [
  {
    id: 'laptop',
    name: 'Ноутбук',
    x: 10,
    y: 15,
    width: 32,
    depth: 22,
  },
] as const;

export class ConfiguratorStore {
  public items: DeskItem[] = [...initialState];
  public selectedId: string | null = null;

  constructor() {
    makeObservable<ConfiguratorStore>(
      this,
      {
        items: observable,
        selectedId: observable,
        selectItem: action,
        moveItem: action,
        selectedItem: computed,
      },
      { deep: true },
    );
  }

  selectItem(id: string | null) {
    this.selectedId = id;
  }

  get selectedItem(): Readonly<DeskItem> | null {
    return this.items.find((item) => item.id === this.selectedId) || null;
  }

  moveItem(id: string, x: number, y: number) {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      return;
    }

    item.x = x;
    item.y = y;
  }
}
