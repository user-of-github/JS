import { action, computed, makeObservable, observable } from 'mobx';
import type { DeskItem } from './types/DeskItem.type.ts';
import { DeskSize } from './constants/desk-size.constant.ts';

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
  public deskWidth = DeskSize.DESK_WIDTH;
  public deskDepth = DeskSize.DESK_DEPTH;

  constructor() {
    makeObservable<ConfiguratorStore>(
      this,
      {
        items: observable,
        selectedId: observable,
        deskWidth: observable,
        deskDepth: observable,
        selectItem: action,
        moveItem: action,
        resizeDesk: action,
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

  resizeDesk(width: number, depth: number): string | null {
    const deskItem = this.items.find((item) => item.id === 'laptop');
    if (!deskItem) {
      return 'Похоже, выбранный предмет не найден.';
    }

    if (width < deskItem.width || depth < deskItem.depth) {
      return 'Стол не может быть меньше предмета.';
    }

    if (width > DeskSize.DESK_WIDTH || depth > DeskSize.DESK_DEPTH) {
      return 'Стол не может быть больше максимального размера.';
    }

    this.deskWidth = width;
    this.deskDepth = depth;

    return null;
  }
}
