export type QuestId = 'till' | 'plant' | 'cats' | 'orchard' | 'foundation' | 'harvest' | 'well';

export interface QuestDef {
  id: QuestId;
  title: string;
  hint: string;
  goal: number;
}

export const QUESTS: QuestDef[] = [
  {
    id: 'till',
    title: 'Till the field',
    hint: 'The field is west of the gate. Hoe six patches inside the fence.',
    goal: 6,
  },
  {
    id: 'plant',
    title: 'Plant four seeds',
    hint: 'Choose seeds from the hotbar and plant them in tilled soil.',
    goal: 4,
  },
  {
    id: 'cats',
    title: 'Meet seven cats',
    hint: 'Sean and Powi came with you. Five more live around the valley. Walk up, or press C to call.',
    goal: 7,
  },
  {
    id: 'orchard',
    title: 'The far orchard',
    hint: 'Cross the footbridge east of the pond and walk through the old apple orchard.',
    goal: 1,
  },
  {
    id: 'foundation',
    title: 'The old foundation',
    hint: 'Follow the south path out of the meadow to the fallen farmhouse.',
    goal: 1,
  },
  {
    id: 'harvest',
    title: 'Bring in a harvest',
    hint: 'Water the field, sleep at the cottage, and pick four ripe crops.',
    goal: 4,
  },
  {
    id: 'well',
    title: 'Restore the well',
    hint: 'Grow three moonflowers and offer them at the old well.',
    goal: 3,
  },
];

export type QuestProgress = Record<QuestId, number>;

export const emptyQuests = (): QuestProgress => ({
  till: 0,
  plant: 0,
  cats: 0,
  orchard: 0,
  foundation: 0,
  harvest: 0,
  well: 0,
});

export function questDone(progress: QuestProgress, id: QuestId): boolean {
  const def = QUESTS.find((quest) => quest.id === id);
  return def ? progress[id] >= def.goal : false;
}

export function completedCount(progress: QuestProgress): number {
  return QUESTS.filter((quest) => questDone(progress, quest.id)).length;
}

export function totalProgress(progress: QuestProgress): number {
  return QUESTS.reduce((sum, quest) => sum + Math.min(progress[quest.id], quest.goal), 0);
}
export function totalGoal(): number {
  return QUESTS.reduce((sum, quest) => sum + quest.goal, 0);
}
