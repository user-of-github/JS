export const ITEM_CATALOG = Object.freeze({
  laptop:   { nameKey: 'laptop',    width: 32, depth: 22 },
  keyboard: { nameKey: 'keyboard', width: 44, depth: 14 },
  monitor:  { nameKey: 'monitor',    width: 24, depth: 20 },
} as const);

export type ItemKind = keyof typeof ITEM_CATALOG;
