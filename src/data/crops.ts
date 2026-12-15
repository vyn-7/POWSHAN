export type CropId = 'turnip' | 'carrot' | 'potato' | 'moonflower';

export interface CropDef {
  id: CropId;
  name: string;
  seedName: string;
  /** Watered nights needed to reach full size. */
  days: number;
  buy: number;
  sell: number;
  blurb: string;
  /** Can be sold at the stand. Moonflowers are for the well. */
  sellable: boolean;
}

export const CROPS: Record<CropId, CropDef> = {
  turnip: {
    id: 'turnip',
    name: 'Turnip',
    seedName: 'Turnip seeds',
    days: 3,
    buy: 8,
    sell: 18,
    blurb: 'Three days. Cheap seed, reliable crop.',
    sellable: true,
  },
  carrot: {
    id: 'carrot',
    name: 'Carrot',
    seedName: 'Carrot seeds',
    days: 4,
    buy: 14,
    sell: 30,
    blurb: 'Four days. Slow to start, good at market.',
    sellable: true,
  },
  potato: {
    id: 'potato',
    name: 'Potato',
    seedName: 'Potato seeds',
    days: 3,
    buy: 10,
    sell: 24,
    blurb: 'Three days. A steady crop that keeps.',
    sellable: true,
  },
  moonflower: {
    id: 'moonflower',
    name: 'Moonflower',
    seedName: 'Moonflower seeds',
    days: 2,
    buy: 40,
    sell: 0,
    blurb: 'Two days. Grown for the well, not the market.',
    sellable: false,
  },
};

export type ItemId = 'hoe' | 'can' | 'turnipSeed' | 'carrotSeed' | 'potatoSeed' | 'moonSeed' | 'hand';

export interface ItemDef {
  id: ItemId;
  label: string;
  hint: string;
  /** Energy spent on a successful use. */
  energy: number;
}

export const ITEMS: Record<ItemId, ItemDef> = {
  hoe: { id: 'hoe', label: 'Hoe', hint: 'turn grass into soil', energy: 3 },
  can: { id: 'can', label: 'Watering can', hint: 'water tilled soil', energy: 2 },
  turnipSeed: { id: 'turnipSeed', label: 'Turnip seeds', hint: 'plant in tilled soil', energy: 1 },
  carrotSeed: { id: 'carrotSeed', label: 'Carrot seeds', hint: 'plant in tilled soil', energy: 1 },
  potatoSeed: { id: 'potatoSeed', label: 'Potato seeds', hint: 'plant in tilled soil', energy: 1 },
  moonSeed: { id: 'moonSeed', label: 'Moonflower seeds', hint: 'plant in tilled soil', energy: 1 },
  hand: { id: 'hand', label: 'Harvest', hint: 'pick ripe crops', energy: 1 },
};

export const HOTBAR: ItemId[] = ['hoe', 'can', 'turnipSeed', 'carrotSeed', 'potatoSeed', 'moonSeed', 'hand'];

export type ProduceId = 'turnip' | 'carrot' | 'potato' | 'moonflower';

export const SEED_CROP: Partial<Record<ItemId, CropId>> = {
  turnipSeed: 'turnip',
  carrotSeed: 'carrot',
  potatoSeed: 'potato',
  moonSeed: 'moonflower',
};

export const CROP_ITEM: Record<CropId, ProduceId> = {
  turnip: 'turnip',
  carrot: 'carrot',
  potato: 'potato',
  moonflower: 'moonflower',
};

/** Sellable produce, in shop order. */
export const PRODUCE_IDS: ProduceId[] = ['turnip', 'carrot', 'potato'];
