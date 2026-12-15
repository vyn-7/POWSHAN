import type { SaveData } from '../systems/save';

export type LetterId = 'welcome' | 'well' | 'orchard' | 'foundation' | 'cats' | 'awake';

export interface Letter {
  id: LetterId;
  kicker: string;
  title: string;
  body: string[];
  sign: string;
  /** Letters arrive one event at a time, not on a fixed calendar. */
  available: (save: SaveData) => boolean;
}

const allCatsMet = (save: SaveData): boolean => Object.values(save.cats).every((cat) => cat.met);

export const LETTERS: Letter[] = [
  {
    id: 'welcome',
    kicker: 'On the kitchen table',
    title: 'The cottage is yours',
    body: [
      'The tools are in the shed. The field is fenced but overgrown. The well is dry, and I never got it running again.',
      'The cats know the place better than I do. Two came with you. The other five are around somewhere. Keep water in the can and food in the ground, and they will get used to you.',
      'Moonflower seeds are in the tin by the door. Plant them, water them, and bring three blooms to the well. That is all I ask.',
    ],
    sign: 'Vane',
    available: () => true,
  },
  {
    id: 'well',
    kicker: 'In the mailbox',
    title: 'About the well',
    body: [
      'You will have found the well by now. The rope is sound. The water is not. Moonflowers are the only thing that brings it back. I do not know why. The people who kept this place before me did the same thing.',
      'The seed stand sells moonflower seeds once you have some coin. Two watered nights is all they need.',
      'The footbridge east of the pond is still standing. The old orchard is on the other side. Take the long way around once, if you have not.',
    ],
    sign: 'Vane',
    available: (save) => save.day >= 3 || save.stats.harvests >= 1,
  },
  {
    id: 'orchard',
    kicker: 'In the mailbox',
    title: 'The old orchard',
    body: [
      'So you crossed the creek. My grandmother planted those apple trees. She sold the fruit at the stand and kept the bruised ones for cider.',
      'The orchard has not been pruned in years, but it still fruits. Sit on the bench if your legs are tired. The creek is loud enough to drown out everything else.',
      'There is a path south of the meadow that leads to the old foundation. Do not expect a house. Only the chimney is left.',
    ],
    sign: 'Vane',
    available: (save) => save.quests.orchard >= 1,
  },
  {
    id: 'foundation',
    kicker: 'In the mailbox',
    title: 'The first house',
    body: [
      'The foundation south of the meadow is older than the cottage. A farmhouse stood there before anyone kept this valley on purpose. It burned down before I was born. My mother said the chimney stood through it.',
      'I used to think I would rebuild it. I never did. You will make your own call.',
      'If you clear the field and keep the cats fed, you will have done more than I managed in my last few years here.',
    ],
    sign: 'Vane',
    available: (save) => save.quests.foundation >= 1,
  },
  {
    id: 'cats',
    kicker: 'In the mailbox',
    title: 'The seven',
    body: [
      'You have met all of them now. Sean will take any attention you offer. Powi wants a warm spot and no sudden moves. Uling wants to be chased, not caught. Adidas decides when a pat is over. Mingkay follows until she does not. Mumu wants you close, never on top of her. Dani wants an audience.',
      'They are not decorations. If you leave the field dry for a week, they will notice.',
      'I left because the walk got longer and the winters got colder. Not because I stopped caring. I would like to hear how they are doing.',
    ],
    sign: 'Vane',
    available: allCatsMet,
  },
  {
    id: 'awake',
    kicker: 'In the mailbox',
    title: 'The water is running',
    body: [
      'The well is running. I read your note twice.',
      'I will come by in the spring, if the road is clear. Put the kettle on. Do not tidy the place on my account.',
      'The valley was never mine to keep. It was only mine to hand on. Thank you for taking it.',
    ],
    sign: 'Vane',
    available: (save) => save.awake,
  },
];

export const LETTER_BY_ID = new Map(LETTERS.map((letter) => [letter.id, letter]));

export function nextLetter(save: SaveData): Letter | null {
  return LETTERS.find((letter) => !save.lettersRead.includes(letter.id) && letter.available(save)) ?? null;
}

export function readLetterCount(save: SaveData): number {
  return LETTERS.filter((letter) => save.lettersRead.includes(letter.id)).length;
}
