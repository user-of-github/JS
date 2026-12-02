import { action, computed, makeObservable, observable } from 'mobx';
import type { DeskItem } from './types/DeskItem.type.ts';
import { DeskSize } from './constants/desk-size.constant.ts';
import { ITEM_CATALOG, type ItemKind } from './constants/items-catalog.constant.ts';

const initialState: readonly DeskItem[] = [
  {
    id: 'laptop',
    nameKey: 'laptop',
    x: 10,
    y: 15,
    width: 32,
    depth: 22,
  },
] as const;

export class ConfiguratorStore {
  public items: DeskItem[] = [...initialState];
  public selectedId: string | null = null;
  public deskWidth: number = DeskSize.DESK_WIDTH;
  public deskDepth: number = DeskSize.DESK_DEPTH;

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
        moveItemBy: action,
        resizeDesk: action,
        addItem: action,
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

  moveItem(id: string, x: number, y: number): string | null {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      return 'Предмет не найден.';
    }

    if (x < 0 || y < 0 || x + item.width > this.deskWidth || y + item.depth > this.deskDepth) {
      return 'Предмет выходит за границу стола.';
    }

    const movedItem = { ...item, x, y };
    const obstacle = this.items.find(
      (other) => other.id !== item.id && this.intersects(other, movedItem),
    );
    if (obstacle) {
      return `Пересечение с «${obstacle.nameKey}».`;
    }

    item.x = x;
    item.y = y;

    return null;
  }

  moveItemBy(id: string, direction: 'left' | 'right' | 'up' | 'down', step: number): void {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      return;
    }

    const maxX = this.deskWidth - item.width;
    const maxY = this.deskDepth - item.depth;

    const deltaX = direction === 'left' ? -step : direction === 'right' ? step : 0;
    const deltaY = direction === 'up' ? -step : direction === 'down' ? step : 0;

    for (
      let x = item.x + deltaX, y = item.y + deltaY;
      x >= 0 && x <= maxX && y >= 0 && y <= maxY;
      x += deltaX, y += deltaY
    ) {
      const candidate = { ...item, x, y };
      const collides = this.items.some(
        (other) => other.id !== item.id && this.intersects(other, candidate),
      );

      if (!collides) {
        item.x = x;
        item.y = y;
        return;
      }
    }
  }

  resizeDesk(width: number, depth: number): string | null {
    if (width < 0 || depth < 0) {
      return 'Некорректный размер стола.';
    }

    if (width > DeskSize.DESK_WIDTH || depth > DeskSize.DESK_DEPTH) {
      return 'Стол не может быть больше максимального размера.';
    }

    const outsideItem = this.items.find(
      (item) => item.x + item.width > width || item.y + item.depth > depth,
    );
    if (outsideItem) {
      return `Предмет «${outsideItem.nameKey}» выходит за границу стола.`;
    }

    this.deskWidth = width;
    this.deskDepth = depth;

    return null;
  }

  addItem(kind: ItemKind): string | null {
    const catalogItem = ITEM_CATALOG[kind];

    const step = 5;
    const position = this.findFreePosition(catalogItem.width, catalogItem.depth, step);

    if (!position) {
      return 'Нет свободного места на столе.';
    }

    const item: DeskItem = {
      ...catalogItem,
      id: crypto.randomUUID(),
      x: position.x,
      y: position.y,
    };

    this.items.push(item);
    this.selectedId = item.id;

    return null;
  }

  private findFreePosition(
    width: number,
    depth: number,
    step: number,
  ): { x: number; y: number } | null {
    const maxX = this.deskWidth - width;
    const maxY = this.deskDepth - depth;

    for (let y = 0; y <= maxY; y += step) {
      for (let x = 0; x <= maxX; x += step) {
        const candidate = { x, y, width, depth };

        if (!this.items.some((item) => this.intersects(item, candidate))) {
          return { x, y };
        }
      }
    }

    return null;
  }

  private intersects(a: DeskItem, b: { x: number; y: number; width: number; depth: number }): boolean {
    return a.x < b.x + b.width
      && a.x + a.width > b.x
      && a.y < b.y + b.depth
      && a.y + a.depth > b.y;
  }
}
